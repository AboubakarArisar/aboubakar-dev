import { useState, useEffect, useRef } from "react"
import { projects } from "./data/projects"
import { site } from "./data/site"
import "./after.css"

const tabs=["Room","Journey","AbouOS","Universe"]
const chapters=[
 ["Umerkot","The Thar Desert","I grew up in a border community in Sindh. Years later, I built Thar Safar so you could ride through the landscape I remember."],
 ["Karachi","A scholarship","A visit to our school in 2015 led to a scholarship. I left home to continue my education in Karachi."],
 ["Sukkur","The first one","I studied computer science at Sukkur IBA University and became the first computer science graduate from my community."],
 ["Lahore","After midnight","These days I build software in Lahore. When the workday ends, I make games, tools and the occasional graveyard for unfinished ideas."]
]
const objects=["Books","Window","Laptop","Notebook","Phone","Bicycle","Telescope"]
const apps=["Projects","Terminal","Résumé","Music","Recycle bin","Wallpaper"]
const grave=projects.find(p=>p.slug==="graveyard")!
function Sculpture(){
 const host=useRef<HTMLDivElement>(null)
 useEffect(()=>{
  let dispose:(()=>void)|undefined, stopped=false
  import("./night.js").then(({sculpt})=>{
   if(!stopped && host.current)dispose=sculpt(host.current)
  }).catch(()=>{if(host.current)host.current.style.background="url(/portrait-768.webp) center/cover"})
  return ()=>{stopped=true;dispose?.()}
 },[])
 return <figure className="hero-figure"><div ref={host} className="study" role="img" aria-label="A rotating sculpture of folded red metal fins"/><figcaption className="meta"><span>Study 01 / Torsion</span><span>Three.js</span></figcaption></figure>
}
function Room({go}:{go:(i:number)=>void}){
 const host=useRef<HTMLDivElement>(null)
 const [ready,set]=useState(false)
 useEffect(()=>{
  let done=false,dispose:(()=>void)|undefined
  const el=host.current!
  import("./night.js").then(({studio})=>{
   if(done)return
   dispose=studio(el,Array.from(el.querySelectorAll("button")))
   set(true)
  }).catch(()=>{if(!done)set(false)})
  return ()=>{done=true;dispose?.()}
 },[])
 return <section className="room">
 <div className="stage" ref={host}>{objects.map((o,i)=><button hidden={!ready} key={o} aria-label={o} onClick={()=>go(i)}><span>{o}</span></button>)}</div>
 <div className="objects">{objects.map((o,i)=><button key={o} onClick={()=>go(i)}>{o}</button>)}</div></section>
}
function Journey({go}:{go:(i:number)=>void}){
 return <div className="journey">{chapters.map(([place,title,body],i)=><article key={place} style={{"--hue":i*66} as React.CSSProperties}>
 <div className="sun"/><div className="city"/><div className="dunes"/><div><small>0{i+1} / 04　 ·　 {place}</small><h1>{title}</h1><p>{body}</p>{i===3?<button onClick={()=>go(3)}>Explore my work ↗</button>:<small>Scroll to continue ↓</small>}</div>
 </article>)}</div>
}
function Universe({initial}:{initial:number}){
 const [index,pick]=useState(initial)
 const p=projects[index]
 return <section className="universe"><div className="sky">{projects.map((q,i)=>{
 const a=i*2.4,r=11+34*Math.sqrt(i/projects.length)
 return <button key={q.slug} data-world={q.slug} aria-label={q.title} title={q.title} aria-pressed={index===i} onClick={()=>pick(i)} style={{left:50+r*Math.cos(a)+'%',top:50+r*Math.sin(a)+'%',filter:'hue-rotate('+i*43+'deg)'}}><i/></button>
 })}</div><article key={p.slug}><small>PROJECT UNIVERSE　 /　 {index+1} OF {projects.length}</small>
 <h1>{p.title}</h1>{p.cover&&<img src={'/work/'+p.slug+'-800.webp'} alt=""/>}<p>{p.summary}</p>
 <div>{p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">{p.liveLabel||"Visit project"} ↗</a>} {p.repoUrl&&<a href={p.repoUrl}>Source ↗</a>}</div>
 <select aria-label="Choose project" value={index} onChange={e=>pick(+e.target.value)}>{projects.map((q,i)=><option key={q.slug} value={i}>{q.title}</option>)}</select></article></section>
}
function Desktop({open,play,music}:{open:(i:number)=>void,play:()=>void,music:boolean}){
 const [windows,show]=useState<number[]>([0]),[wall,change]=useState(0),[log,print]=useState("help · projects · whoami · date · clear")
 const focus=(i:number)=>show(old=>[...old.filter(n=>n!==i),i])
 return <section className={'desktop wall'+wall}><aside>{apps.map((a,i)=><button key={a} onClick={()=>focus(i)}><b>{["▤","›_","▧","♫","♲","◩"][i]}</b>{a}</button>)}</aside>
 {windows.map((i,k)=><article key={i} style={{zIndex:k+1}} onPointerDown={()=>focus(i)}>
 <header onPointerDown={e=>{
 if((e.target as Element).closest("button"))return
 const el=e.currentTarget,win=el.parentElement!,x=e.clientX-win.offsetLeft,y=e.clientY-win.offsetTop
 el.setPointerCapture(e.pointerId)
 el.onpointermove=ev=>{if(!el.hasPointerCapture(ev.pointerId))return
 win.style.left=Math.max(0,Math.min(innerWidth-win.offsetWidth,ev.clientX-x))+'px'
 win.style.top=Math.max(0,Math.min(win.parentElement!.clientHeight-60,ev.clientY-y))+'px'}
 }}>{apps[i]}<button aria-label="Close" onClick={()=>show(old=>old.filter(n=>n!==i))}>×</button></header>
 <div>{i===0?projects.map((p,n)=><button key={p.slug} onClick={()=>open(n)}>{p.title} ↗</button>):i===1?<form onSubmit={e=>{
 e.preventDefault();const field=e.currentTarget.elements.namedItem("cmd") as HTMLInputElement
 const cmd=field.value.trim().toLowerCase();field.value=""
 if(cmd==="projects")focus(0)
 if(cmd==="midnight")open(projects.indexOf(grave))
 print(cmd==="clear"?"":cmd==="whoami"?site.name+" · "+site.role:cmd==="date"?new Date().toLocaleString():cmd==="projects"?"Opened Projects":"Commands: projects, whoami, date, clear")
 }}><p>{log}</p>› <input autoComplete="off" name="cmd" aria-label="Command"/></form>:i===2?<><h2>{site.name}</h2><p>{site.role} · Sukkur IBA University</p><a href={site.resume} target="_blank" rel="noreferrer">Read résumé ↗</a>　<a href="/experience">Experience ↗</a></>:i===3?<button onClick={play}>{music?"Pause":"Play"} · Desert nocturne</button>:i===4?<a href={grave.liveUrl}>The Graveyard of My Ideas ↗</a>:["Nebula","Dusk","Forest"].map((s,n)=><button key={s} onClick={()=>change(n)}>{s}</button>)}</div></article>)}
 <small title="Try midnight in Terminal">AbouOS　·　{windows.length} open</small></section>
}
export default function After(){
 const [tab,set]=useState(0),[index,pick]=useState(0),[sound,toggle]=useState(false),[music,play]=useState(false)
 useEffect(()=>{
 if(!sound&&!music)return
 const ctx=new AudioContext()
 if(sound){
 const buf=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate)
 const d=buf.getChannelData(0);let v=0
 for(let i=0;i<d.length;i++){v=.88*v+.12*(Math.random()-.5);d[i]=v*.32}
 const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(ctx.destination);src.start()
 }
 let n=0
 function note(){const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime
 o.frequency.value=[146.83,220,293.66,329.63,440,329.63,246.94,220][n++%8];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+3);o.connect(g).connect(ctx.destination);o.start();o.stop(t+3)}
 const timer=music?window.setInterval(note,680):undefined
 if(music)note()
 return ()=>{clearInterval(timer);void ctx.close()}
 },[music,sound])
 function open(n:number){pick(n);set(3)}
 function go(i:number){
 if(i===4){location.href='mailto:'+site.email;return}
 if([3,5,6].includes(i)){open(projects.findIndex(p=>p.slug===({3:"graveyard",5:"thar-safar",6:"farsun"} as Record<number,string>)[i]));return}
 set(i===2?2:1)
 }
 return <><section className="hero wrap grid">
 <div className="hero-text"><p className="meta hero-eyebrow">Abou Bakar Arisar / Experiments</p>
 <h1 className="hero-title">After <span className="accent">Hours.</span></h1>
 <p className="hero-lede">A room in Lahore, a bicycle in Thar, and a telescope pointed at Saturn. Pick an object to see where it takes you.</p>
 <div className="hero-actions"><a className="button" href="#studio">Enter the room ↓</a><a className="link" href="/">Back home ↗</a></div></div>
 <Sculpture/></section>
 <div className="night wrap" id="studio"><nav><div>{tabs.map((s,i)=><button key={s} aria-pressed={tab===i} onClick={()=>{pick(0);set(i)}}>{s}</button>)}</div><button aria-pressed={sound} onClick={()=>toggle(!sound)}>Rain {sound?"on":"off"}</button>{music&&<button onClick={()=>play(false)}>♫ Pause</button>}</nav>
 {tab===0?<Room go={go}/>:tab===1?<Journey go={set}/>:tab===2?<Desktop open={open} play={()=>play(!music)} music={music}/>:<Universe initial={index}/>}</div></>
}
