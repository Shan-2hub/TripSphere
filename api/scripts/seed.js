import 'dotenv/config';
import bcrypt from 'bcryptjs';
import {query,pool} from '../src/db.js';
const accounts=[
 {name:'TripSphere Demo Manager',email:'manager@tripsphere.local',password:'TripSphere@2026Secure',role:'property_manager'},
 {name:'TripSphere Demo Admin',email:'admin@tripsphere.local',password:'TripSphereAdmin@2026',role:'platform_admin'},
 {name:'TripSphere Support',email:'support@tripsphere.local',password:'TripSphereSupport@2026',role:'support_agent'},
 {name:'TripSphere Traveler',email:'traveler@tripsphere.local',password:'TripSphereTraveler@2026',role:'traveler'}
];
for(const a of accounts){const hash=await bcrypt.hash(a.password,12);await query(`INSERT INTO users(name,email,password_hash,role) VALUES($1,lower($2),$3,$4) ON CONFLICT(email) DO NOTHING`,[a.name,a.email,hash,a.role]);}
const manager=(await query("SELECT id FROM users WHERE email='manager@tripsphere.local'")).rows[0].id;
const listings=[
 ['Marina Grove Boutique Stay','Chennai','12 Marina Beach Road, Chennai, India','A calm boutique stay close to the Chennai waterfront, dining and city attractions.',['WiFi','Breakfast','Pool']],
 ['Bandra Palm House','Mumbai','24 Hill Road, Bandra West, Mumbai, India','A stylish city retreat with easy access to cafes, shopping and the western suburbs.',['WiFi','Gym','Air conditioning']],
 ['Indiranagar Garden Suites','Bengaluru','100 Feet Road, Indiranagar, Bengaluru, India','Comfortable contemporary suites in a lively Bengaluru neighbourhood.',['WiFi','Workspace','Breakfast']],
 ['Connaught Courtyard','New Delhi','18 Janpath, New Delhi, India','A refined base for exploring central Delhi and its cultural landmarks.',['WiFi','Restaurant','Parking']],
 ['Hitech City Haven','Hyderabad','Madhapur Main Road, Hyderabad, India','Modern accommodation near Hyderabad technology and business districts.',['WiFi','Pool','Airport shuttle']],
 ['Candolim Coast Retreat','Goa','Candolim Beach Road, Goa, India','A relaxed coastal stay with convenient beach access and tropical gardens.',['WiFi','Pool','Beach access']],
 ['Pink City Heritage House','Jaipur','MI Road, Jaipur, India','A heritage-inspired stay close to Jaipur markets and historic sites.',['WiFi','Restaurant','Breakfast']],
 ['Edinburgh Central Stay','Edinburgh','10 Princes Street, Edinburgh, UK','A centrally located accommodation with comfortable rooms and convenient access to Edinburgh attractions.',['WiFi','Breakfast','Air conditioning']],
 ['Kochi Harbour View','Kochi','Marine Drive, Kochi, India','A waterfront stay overlooking the harbour and historic city neighbourhoods.',['WiFi','Restaurant','Harbour view']]
];
for(const [name,destination,address,description,amenities] of listings){
 let p=(await query('SELECT id FROM properties WHERE owner_id=$1 AND name=$2',[manager,name])).rows[0];
 if(!p)p=(await query('INSERT INTO properties(owner_id,name,description,destination,address,amenities) VALUES($1,$2,$3,$4,$5,$6) RETURNING id',[manager,name,description,destination,address,JSON.stringify(amenities)])).rows[0];
 let room=(await query('SELECT id FROM rooms WHERE property_id=$1 LIMIT 1',[p.id])).rows[0];
 if(!room)room=(await query("INSERT INTO rooms(property_id,name,description,capacity,bed_configuration) VALUES($1,'Deluxe Double Room','Comfortable room with private bathroom and modern essentials.',2,'1 Double Bed') RETURNING id",[p.id])).rows[0];
 let rate=(await query('SELECT id FROM rate_plans WHERE room_id=$1 LIMIT 1',[room.id])).rows[0];
 if(!rate)await query("INSERT INTO rate_plans(room_id,name,currency,nightly_rate,tax_rate,cancellation_hours) VALUES($1,'Flexible Standard Rate',$2,$3,$4,24)",[room.id,destination==='Edinburgh'?'GBP':'INR',destination==='Edinburgh'?120:4500,destination==='Edinburgh'?.20:.12]);
 const currency=destination==='Edinburgh'?'GBP':'INR';
 await query(`INSERT INTO inventory(room_id,stay_date,total) SELECT $1,d::date,3 FROM generate_series(CURRENT_DATE,CURRENT_DATE+180,interval '1 day') d ON CONFLICT(room_id,stay_date) DO NOTHING`,[room.id]);
}
console.log('TripSphere demo seed completed. Existing records were preserved.');
await pool.end();
