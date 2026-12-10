'use client';
import { useState } from 'react';

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4311/api/v1';

async function call(path: string, body?: any, token?: string) {
  const response = await fetch(`${API}${path}`, {
    method: body ? 'POST' : 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error?.message || `Request failed (${response.status})`);
  return data;
}

export default function Home() {
  const [mode, setMode] = useState('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('traveler');
  const [token, setToken] = useState('');
  const [user, setUser] = useState<any>(null);
  const [dest, setDest] = useState('');
  const [properties, setProperties] = useState<any[]>([]);
  const [error, setError] = useState('');
  const [bookings, setBookings] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [searching, setSearching] = useState(false);
  const [loadingBookings, setLoadingBookings] = useState(false);

  async function submit(event: any) {
    event.preventDefault();
    setError('');
    try {
      const result = await call(`/auth/${mode}`, { name, email, password, role });
      setToken(result.accessToken);
      setUser(result.user);
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    }
  }

  async function search() {
    setError('');
    setSearched(false);
    if (!dest.trim()) {
      setError('Enter a destination before searching.');
      return;
    }
    setSearching(true);
    try {
      const result = await call(`/properties?destination=${encodeURIComponent(dest.trim())}`);
      setProperties(result.data || []);
      setSearched(true);
    } catch (err: any) {
      setError(err.message || 'Property search failed. Please try again.');
    } finally {
      setSearching(false);
    }
  }

  async function myBookings() {
    setError('');
    setLoadingBookings(true);
    try {
      const result = await call('/reservations', undefined, token);
      setBookings(result.data || []);
    } catch (err: any) {
      setError(err.message || 'Could not load reservations. Please sign in again.');
    } finally {
      setLoadingBookings(false);
    }
  }

  if (!user) return (
    <main style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      <section style={{ padding: '12vh 8vw', background: 'linear-gradient(140deg,#06354a,#07111f)' }}>
        <p style={{ color: '#67e8f9', letterSpacing: 5 }}>TRAVEL, REIMAGINED</p>
        <h1 style={{ fontSize: 64 }}>Find your<br /><span style={{ color: '#67e8f9' }}>somewhere.</span></h1>
        <p>Search stays, compare room options and manage every reservation.</p>
      </section>
      <form onSubmit={submit} style={{ padding: '12vh 8vw', maxWidth: 600 }}>
        <h2 style={{ fontSize: 32 }}>{mode === 'register' ? 'Create your account' : 'Sign in'}</h2>
        {mode === 'register' && <input required placeholder="Full name" value={name} onChange={e => setName(e.target.value)} style={field} />}
        <input required type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={field} />
        <input required minLength={10} type="password" placeholder="Password (10+ characters)" value={password} onChange={e => setPassword(e.target.value)} style={field} />
        {mode === 'register' && <select value={role} onChange={e => setRole(e.target.value)} style={field}><option value="traveler">Traveler</option><option value="property_manager">Property manager</option></select>}
        <button style={button}>{mode === 'register' ? 'Create account' : 'Sign in'}</button>
        {error && <p style={{ color: '#fb7185' }}>{error}</p>}
        <p><button type="button" onClick={() => setMode(mode === 'register' ? 'login' : 'register')} style={{ background: 'none', color: '#67e8f9', border: 0 }}>{mode === 'register' ? 'Already registered? Sign in' : 'Create account'}</button></p>
      </form>
    </main>
  );

  return (
    <main style={{ maxWidth: 1100, margin: 'auto', padding: 32 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between' }}>
        <h1>Trip<span style={{ color: '#67e8f9' }}>Sphere</span></h1>
        <p>{user.name} · {user.role} <button onClick={() => { setToken(''); setUser(null); setBookings([]); }}>Sign out</button></p>
      </header>
      <h2 style={{ fontSize: 36 }}>Where would you like to go?</h2>
      <form onSubmit={e => { e.preventDefault(); void search(); }} style={{ display: 'flex', gap: 8 }}>
        <input placeholder="Destination" value={dest} onChange={e => setDest(e.target.value)} style={{ ...field, flex: 1 }} />
        <button type="submit" disabled={searching} style={{ ...button, opacity: searching ? 0.7 : 1 }}>{searching ? 'Searching…' : 'Search'}</button>
      </form>
      {error && <p role="alert" style={{ color: '#fbbf24' }}>{error}</p>}
      <h2>Properties</h2>
      {properties.length > 0 ? properties.map(property => (
        <article key={property.id} style={{ padding: 20, background: '#101e31', margin: '12px 0', borderRadius: 12 }}>
          <h3>{property.name}</h3><p>{property.destination} · {property.address}</p><p>{property.description}</p>
          <p>{property.rooms?.map((room: any) => room.name).join(', ')}</p>
        </article>
      )) : searched ? (
        <p>No properties found for “{dest}”. Try another destination, or add a property and its inventory from a property-manager account.</p>
      ) : (
        <p>Enter a destination and select Search to find available properties. Only real property records are displayed.</p>
      )}
      <h2>My reservations / itinerary</h2>
      <button onClick={myBookings} disabled={loadingBookings} style={{ ...button, opacity: loadingBookings ? 0.7 : 1 }}>{loadingBookings ? 'Loading…' : 'Refresh reservations'}</button>
      {bookings.map(booking => <p key={booking.id}>{booking.reference} · {booking.check_in} – {booking.check_out} · {booking.status} · {booking.currency} {booking.total}</p>)}
    </main>
  );
}

const field: any = { display: 'block', width: '100%', padding: 14, margin: '12px 0', background: '#101e31', border: '1px solid #334155', borderRadius: 8, color: 'white' };
const button: any = { padding: 14, background: '#67e8f9', color: '#07111f', border: 0, borderRadius: 8, fontWeight: 700, cursor: 'pointer' };
