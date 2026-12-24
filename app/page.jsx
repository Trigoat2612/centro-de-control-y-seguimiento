'use client';
import {useEffect,useState} from 'react';
const empty={tasks:[],routes:[],integrations:[],accounts:[],published_at:null};
const sections=[['tasks','Pendientes','◷'],['routes','Rutas de Drive','▤'],['integrations','Integraciones','▦'],['accounts','Cuentas y fuentes','◎']];
const columns={
 tasks:[['title','Tema'],['area','Área'],['state','Estado'],['priority','Prioridad'],['next_action','Siguiente acción'],['updated_at','Último movimiento']],
 routes:[['title','Ruta'],['category','Categoría'],['specialty','Especialidad'],['verified_at','Verificación']],
 integrations:[['name','Integración'],['specialty','Especialidad'],['state','Estado'],['priority','Prioridad']],
 accounts:[['label','Cuenta'],['connection_state','Conexión'],['last_sync_at','Última revisión']]
};
const safeLink=x=>{try{const u=new URL(x);return u.protocol==='https:'&&u.hostname==='drive.google.com'?x:null}catch{return null}};
const showDate=v=>{if(!v)return 'Sin verificar';const d=new Date(v);return Number.isNaN(d.valueOf())?String(v).slice(0,10):new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',dateStyle:'short'}).format(d)};
const showTime=v=>{if(!v)return '';const d=new Date(v);return Number.isNaN(d.valueOf())?'':new Intl.DateTimeFormat('es-PE',{timeZone:'America/Lima',dateStyle:'short',timeStyle:'short'}).format(d)};
const short=v=>v||'—';
export default function Home(){
 const [tab,setTab]=useState('tasks'),[query,setQuery]=useState(''),[filter,setFilter]=useState(''),[data,setData]=useState(empty),[loaded,setLoaded]=useState(false),[error,setError]=useState(''),[loading,setLoading]=useState(true);
 async function load(signal){
  setLoading(true);setError('');
  try{
   const r=await fetch('/api/dashboard',{cache:'no-store',signal});
   if(!r.ok)throw new Error('Datos no disponibles');
   const j=await r.json();
   if(!['tasks','routes','integrations','accounts'].every(k=>Array.isArray(j[k])))throw new Error('Respuesta inválida');
   setData(j);setLoaded(true);
  }catch(e){if(e.name!=='AbortError')setError('No se pudo consultar Neon. Vuelve a intentar en unos momentos.');}
  finally{if(!signal?.aborted)setLoading(false)}
 }
 useEffect(()=>{const controller=new AbortController();load(controller.signal);return()=>controller.abort()},[]);
 const field=tab==='tasks'?'state':tab==='integrations'||tab==='routes'?'specialty':'connection_state';
 const options=[...new Set(data[tab].map(x=>x[field]).filter(Boolean))];
 const rows=data[tab].filter(x=>(!filter||x[field]===filter)&&Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase()));
 const open=data.tasks.filter(x=>!['cerrado','concluido'].includes(String(x.state).toLowerCase()));
 const metrics=[['Pendientes',open.length],['Prioridad alta',open.filter(x=>['alta','crítica'].includes(String(x.priority).toLowerCase())).length],['Rutas de Drive',data.routes.length],['Integraciones',data.integrations.length]];
 return <div className="shell"><aside><div className="brand"><span className="mark">CC</span><div>Centro de Control<small>y Seguimiento</small></div></div><nav>{sections.map(([id,name,icon])=><button key={id} className={tab===id?'active':''} onClick={()=>{setTab(id);setFilter('');setQuery('')}}><span>{icon}</span>{name}</button>)}</nav><div className="asidefoot">Asistente de análisis: Igor</div></aside><main><header><div><h1>{sections.find(x=>x[0]===tab)[1]}</h1><p>Seguimiento integral de actividades y fuentes</p>{loaded&&data.published_at&&<p>Última publicación: {showTime(data.published_at)} (Perú)</p>}</div><div className="headerActions"><span className="chip">{loading?'Consultando Neon…':loaded?'Datos reales · Neon':'Datos no disponibles'}</span><button className="primary" onClick={()=>load()} disabled={loading}>{loading?'Actualizando…':'Actualizar'}</button></div></header>{error&&<div className="notice" role="status">{error}{loaded?' Se conserva la última consulta correcta.':''}</div>}
 <div className="metrics">{metrics.map(([label,value])=><article key={label}><p>{label}</p><strong>{loaded?value:'—'}</strong></article>)}</div>
 <section className="panel"><div className="panelHead"><h2>{sections.find(x=>x[0]===tab)[1]}</h2><span>{loaded?rows.length+' registros':loading?'Cargando…':'No disponible'}</span></div><div className="toolbar"><input aria-label="Buscar" placeholder="Buscar..." value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filtrar" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Todos</option>{options.map(x=><option key={x}>{x}</option>)}</select></div><div className="tableWrap"><table><thead><tr>{columns[tab].map(([key,label])=><th key={key}>{label}</th>)}{tab==='routes'&&<th>Ruta de Drive</th>}</tr></thead><tbody>{rows.map(x=><tr key={x.id}>{columns[tab].map(([key])=><td key={key}>{['state','priority','connection_state'].includes(key)?<span className={'tag '+(['alta','crítica'].includes(String(x[key]).toLowerCase())?'urgent':'')}>{short(x[key])}</span>:key.endsWith('_at')?showDate(x[key]):short(x[key])}</td>)}{tab==='routes'&&<td>{safeLink(x.url)?<a target="_blank" rel="noopener noreferrer" href={safeLink(x.url)}>Abrir ↗</a>:'—'}</td>}</tr>)}</tbody></table>{!rows.length&&<p className="empty">{loading&&!loaded?'Cargando registros…':!loaded?'Los datos reales aún no están disponibles.':'No se encontraron registros.'}</p>}</div></section>
 <p className="footer">Vista pública de seguimiento · Fuentes y evidencias privadas no expuestas. Actualización diaria por Igor.</p></main></div>
}
