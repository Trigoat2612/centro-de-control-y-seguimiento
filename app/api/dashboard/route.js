import {getServerSession} from 'next-auth';
import {authOptions,authReady,canAccess} from '../../../lib/auth';
import pg from 'pg';
export const dynamic='force-dynamic';
export const runtime='nodejs';
let pool;
const response=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'private, no-store'}});
export async function GET(){
 if(!authReady()||!process.env.DATABASE_URL)return response({error:'Fuente no configurada'},503);
 const session=await getServerSession(authOptions);
 if(!canAccess(session?.user?.email))return response({error:'No autorizado'},401);
 try {
  pool??=new pg.Pool({connectionString:process.env.DATABASE_URL,max:3,connectionTimeoutMillis:5000,idleTimeoutMillis:10000});
  const [tasks,routes,integrations,accounts]=await Promise.all([
   pool.query('select id,title,area,state,priority,next_action,updated_at,source_url from centro_seguimiento.tasks order by updated_at desc limit 1000'),
   pool.query('select id,title,category,specialty,url,verified_at from centro_seguimiento.drive_routes order by title limit 1000'),
   pool.query('select id,name,specialty,state,priority,evidence_url from centro_seguimiento.integrations order by specialty,name limit 1000'),
   pool.query('select id,label,email,connection_state,last_sync_at from centro_seguimiento.source_accounts order by label')
  ]);
  return response({tasks:tasks.rows,routes:routes.rows,integrations:integrations.rows,accounts:accounts.rows});
 }catch(err){return response({error:'No se pudo consultar la fuente'},503);}
}