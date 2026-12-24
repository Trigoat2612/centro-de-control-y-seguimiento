'use client';
import {useEffect,useState} from 'react';
const demo={
 tasks:[
 {id:'demo-1',title:'Validar servicio de ejemplo',area:'Equipo técnico',state:'Por validar',priority:'Alta',next_action:'Solicitar evidencia de prueba',updated_at:'2026-12-24',source_url:null},
 {id:'demo-2',title:'Revisar acta de aceptación de ejemplo',area:'Documentación',state:'Pendiente',priority:'Media',next_action:'Revisar observaciones y confirmar versión',updated_at:'2026-12-23',source_url:null},
 {id:'demo-3',title:'Coordinar próxima sesión de capacitación',area:'Agenda',state:'Programado',priority:'Media',next_action:'Confirmar cronograma',updated_at:'2026-12-22',source_url:null},
 {id:'demo-4',title:'Consulta de documentación de ejemplo',area:'Gestión',state:'En espera',priority:'Baja',next_action:'Esperar respuesta del equipo',updated_at:'2026-12-22',source_url:null}],
 routes:[{id:'r1',title:'Repositorio de documentación técnica',category:'Integraciones',specialty:'Civil',url:null,verified_at:null},{id:'r2',title:'Actas y evidencias de prueba',category:'Pruebas',specialty:'Laboral',url:null,verified_at:null},{id:'r3',title:'Documentos de capacitación',category:'Capacitación',specialty:'Familia',url:null,verified_at:null}],
 integrations:[{id:'i1',name:'Servicio de ejemplo A',specialty:'Laboral',state:'Por validar',priority:'Alta',evidence_url:null},{id:'i2',name:'Servicio de ejemplo B',specialty:'Civil',state:'En desarrollo',priority:'Media',evidence_url:null},{id:'i3',name:'Servicio de ejemplo C',specialty:'Familia',state:'Por mapear',priority:'No priorizada',evidence_url:null}],
 accounts:[{id:'a1',label:'Cuenta de trabajo (ejemplo)',email:null,connection_state:'No conectada',last_sync_at:null},{id:'a2',label:'Cuenta alternativa (ejemplo)',email:null,connection_state:'No conectada',last_sync_at:null}]
};
const sections=[['tasks','Pendientes','◷'],['routes','Rutas de Drive','▤'],['integrations','Integraciones','▦'],['accounts','Cuentas y fuentes','◎']];
const columns={
tasks:[['title','Tema'],['area','Área'],['state','Estado'],['priority','Prioridad'],['next_action','Siguiente acción'],['updated_at','Último movimiento']],
routes:[['title','Ruta'],['category','Categoría'],['specialty','Especialidad'],['verified_at','Verificación']],
integrations:[['name','Integración'],['specialty','Especialidad'],['state','Estado'],['priority','Prioridad']],
accounts:[['label','Cuenta'],['email','Buzón'],['connection_state','Conexión'],['last_sync_at','Última revisión']]
};
const safeLink=(x)=>{try{return new URL(x).protocol==='https:'?x:null}catch{return null}};
const showDate=(v)=>v?String(v).slice(0,10):'Sin verificar';
const short=(v)=>v||'—';
export default function Home(){
const [tab,setTab]=useState('tasks'),[query,setQuery]=useState(''),[filter,setFilter]=useState(''),[data,setData]=useState(demo),[mode,setMode]=useState('demo'),[error,setError]=useState(''),[loading,setLoading]=useState(false);
async function load(){setLoading(true);setError('');try{const r=await fetch('/api/dashboard',{cache:'no-store'});if(r.status===401){setError('Inicia sesión para consultar datos privados.');return}if(!r.ok)throw new Error();const j=await r.json();setData(j);setMode('private')}catch{setError('Fuente privada no configurada o temporalmente inaccesible.')}finally{setLoading(false)}}
function reset(){setData(demo);setMode('demo');setError('')}
const field=tab==='tasks'?'state':tab==='integrations'||tab==='routes'?'specialty':'connection_state';
const options=[...new Set(data[tab].map(x=>x[field]).filter(Boolean))];
const rows=data[tab].filter(x=>(!filter||x[field]===filter)&&Object.values(x).join(' ').toLowerCase().includes(query.toLowerCase()));
const open=data.tasks.filter(x=>x.state!=='Cerrado');
const metrics=[['Pendientes',open.length],['Prioridad alta',open.filter(x=>x.priority==='Alta'||x.priority==='Crítica').length],['Rutas de Drive',data.routes.length],['Integraciones',data.integrations.length]];
return <div className="shell"><aside><div className="brand"><span className="mark">CC</span><div>Centro de Control<small>y Seguimiento</small></div></div><nav>{sections.map(([id,name,icon])=><button key={id} className={tab===id?'active':''} onClick={()=>{setTab(id);setFilter('');setQuery('')}}><span>{icon}</span>{name}</button>)}</nav><div className="asidefoot">Asistente de análisis: Igor</div></aside><main><header><div><h1>{sections.find(x=>x[0]===tab)[1]}</h1><p>Seguimiento integral de actividades y fuentes</p></div><div className="headerActions"><span className="chip">{mode==='demo'?'Datos de demostración':'Modo privado'}</span>{mode==='demo'?<><a className="btn" href="/api/auth/signin">Iniciar sesión</a><button className="primary" onClick={load} disabled={loading}>{loading?'Consultando…':'Consultar datos privados'}</button></>:<><button onClick={load} disabled={loading}>Actualizar</button><button onClick={reset}>Ver demo</button><a className="btn" href="/api/auth/signout">Salir</a></>}</div></header>{error&&<div className="notice" role="status">{error}</div>}
<div className="metrics">{metrics.map(([label,value])=><article key={label}><p>{label}</p><strong>{value}</strong></article>)}</div>
<section className="panel"><div className="panelHead"><h2>{sections.find(x=>x[0]===tab)[1]}</h2><span>{rows.length} registros</span></div><div className="toolbar"><input aria-label="Buscar" placeholder="Buscar..." value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Filtrar" value={filter} onChange={e=>setFilter(e.target.value)}><option value="">Todos</option>{options.map(x=><option key={x}>{x}</option>)}</select></div><div className="tableWrap"><table><thead><tr>{columns[tab].map(([key,label])=><th key={key}>{label}</th>)}{tab!=='accounts'&&<th>Fuente</th>}</tr></thead><tbody>{rows.map(x=><tr key={x.id}>{columns[tab].map(([key])=><td key={key}>{key==='state'||key==='priority'||key==='connection_state'?<span className={'tag '+(x[key]==='Alta'||x[key]==='Crítica'?'urgent':'')}>{short(x[key])}</span>:key.endsWith('_at')?showDate(x[key]):short(x[key])}</td>)}{tab!=='accounts'&&<td>{safeLink(x.source_url||x.url||x.evidence_url)?<a target="_blank" rel="noopener noreferrer" href={safeLink(x.source_url||x.url||x.evidence_url)}>Abrir ↗</a>:'—'}</td>}</tr>)}</tbody></table>{!rows.length&&<p className="empty">No se encontraron registros.</p>}</div></section>
<p className="footer">{mode==='demo'?'Demostración ficticia · Las cuentas de correo y las rutas reales aún no están sincronizadas.':'Consulta privada · No se presume cierre sin evidencia.'}</p></main></div>
}