import pg from 'pg';
export const dynamic='force-dynamic';
export const runtime='nodejs';
let pool;
const response=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store','X-Robots-Tag':'noindex, nofollow'}});
const fields={
 tasks:['id','title','area','state','priority','next_action','updated_at'],
 routes:['id','title','category','specialty','url','verified_at'],
 integrations:['id','name','specialty','state','priority'],
 accounts:['id','label','connection_state','last_sync_at']
};
const sanitizeText=v=>typeof v==='string'?v.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi,'[correo omitido]').replace(/https?:\/\/\S+/gi,'[enlace omitido]').slice(0,1000):typeof v==='number'?String(v):null;
const safeDrive=v=>{try{const u=new URL(v);return u.protocol==='https:'&&u.hostname==='drive.google.com'&&/^\/drive(?:\/u\/\d+)?\/folders\/[A-Za-z0-9_-]+\/?$/.test(u.pathname)&&!u.username&&!u.password?u.origin+u.pathname:null}catch{return null}};
function project(payload){
 const result={};
 for(const [key,keys] of Object.entries(fields)){
  if(!Array.isArray(payload?.[key]))throw new Error('Invalid snapshot');
  result[key]=payload[key].slice(0,1000).map(row=>Object.fromEntries(keys.map(k=>[k,k==='url'?safeDrive(row?.[k]):sanitizeText(row?.[k])])));
 }
 return result;
}
export async function GET(){
 if(!process.env.DATABASE_URL)return response({error:'Fuente no configurada'},503);
 try{
  pool??=new pg.Pool({connectionString:process.env.DATABASE_URL,max:3,connectionTimeoutMillis:5000,idleTimeoutMillis:10000});
  const {rows}=await pool.query('select payload,published_at from centro_seguimiento.public_dashboard where id=1');
  if(!rows.length)return response({error:'Resumen aún no disponible'},503);
  return response({...project(rows[0].payload),published_at:rows[0].published_at});
 }catch{return response({error:'No se pudo consultar el resumen'},503);}
}
