'use client';
import {useState} from 'react';
import Link from 'next/link';
import {archive} from '@/data/archive';
export function ArchiveV2({featured=false}:{featured?:boolean}) {
 const [expanded,setExpanded]=useState(''); const [filter,setFilter]=useState('All'); const [view,setView]=useState('Grid');
 const entries=archive.filter(x=>filter==='All'||x.kind===filter).slice(0,featured?4:undefined);
 return <section className="archive-section"><div className="section-head"><div><p className="kicker">01 / SELECTED ENTRIES</p><h2>The Archive.</h2></div>{featured?<Link href="/work">Full archive</Link>:<div className="filters">{['Grid','Index'].map(v=><button key={v} aria-pressed={view===v} onClick={()=>setView(v)}>{v}</button>)}</div>}</div>
 {!featured&&<div className="filters">{['All','Security','Technology','Creative','Photography'].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div>}
 <div className={view==='Grid'?'archive-grid dynamic-grid':'archive-index'}>{entries.map(e=><article className="entry" data-expanded={expanded===e.id} key={e.id}><button className="expand-card" aria-expanded={expanded===e.id} onClick={()=>setExpanded(expanded===e.id?'':e.id)}>{expanded===e.id?'Collapse preview':'Expand preview'}</button><Link className="entry-link" href={'/projects/'+e.id} key={e.id}><div className="entry-cover"><span className="kicker">ENTRY / {String(archive.indexOf(e)+1).padStart(3,'0')}</span><div className="cover-art"><span className="cover-title">{e.title}</span><small>{e.tools}</small></div><span className="kicker">{e.kind} / {e.date}</span></div><div className="entry-meta"><div><h3>{e.title}</h3><p>{e.summary}</p><small>{e.status} · {e.date}</small></div></div></Link>{expanded===e.id&&<p className="expanded-detail">{e.detail}</p>}</article>)}</div></section>
}
