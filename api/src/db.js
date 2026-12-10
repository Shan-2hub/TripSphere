import pg from 'pg'; const {Pool}=pg;
export const pool=new Pool({connectionString:process.env.DATABASE_URL,max:15});
export const query=(s,p=[])=>pool.query(s,p);
export async function transaction(fn){const c=await pool.connect();try{await c.query('BEGIN');const x=await fn(c);await c.query('COMMIT');return x;}catch(e){await c.query('ROLLBACK');throw e;}finally{c.release();}}
