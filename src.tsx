import React,{useState,useRef,useLayoutEffect,useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './style.css';
const query=matchMedia('(prefers-reduced-motion: reduce)');
type Step={action:string;focus:string;pass:boolean};
function App(){
 const [flawed,variant]=useState(false),[reduce,motion]=useState(query.matches),[open,setOpen]=useState(false),[exiting,setExiting]=useState(false),[steps,record]=useState<Step[]>([]);
 const trigger=useRef<HTMLButtonElement>(null),item=useRef<HTMLButtonElement>(null);
 const tick=useRef<null|number>(null),pending=useRef<{action:string;skip:boolean}|null>(null),closing=useRef(false);
 useEffect(()=>{const update=()=>motion(query.matches);query.addEventListener('change',update);return()=>query.removeEventListener('change',update);},[]);
 useLayoutEffect(()=>{
   const p=pending.current;if(!p)return;pending.current=null;
   const expected=open?item.current:trigger.current;
   if(!p.skip)expected?.focus();
   const focus=document.activeElement===item.current?'Rename':document.activeElement===trigger.current?'Actions':'Elsewhere';
   record(old=>[...old,{action:p.action,focus,pass:document.activeElement===expected}]);
 },[open]);
 function close(){
   closing.current=!reduce;setExiting(!reduce);
   if(tick.current!==null)clearTimeout(tick.current);
   tick.current=window.setTimeout(()=>{closing.current=false;setExiting(false);tick.current=null;},800);
   pending.current={action:'Escape',skip:false};setOpen(false);
 }
 function show(){
   pending.current={action:steps.length?'Reopen':'Open',skip:flawed&&closing.current&&!reduce};
   setOpen(true);
 }
 function reset(next:boolean){
   if(tick.current!==null)clearTimeout(tick.current);closing.current=false;pending.current=null;
   variant(next);setOpen(false);setExiting(false);record([]);trigger.current?.focus();
 }
 return <main><header><span className="badge">KEYBOARD LAB · 01</span><h1>Motion Path Check</h1><p>Does focus follow a menu when you close and reopen it?</p></header>
 <section className="panel"><div className="bar"><h2>Interactive fixture</h2><span className="mode">{reduce?'Reduced motion':'Standard motion'}</span></div>
 <div className="controls"><button aria-pressed={!flawed} onClick={()=>reset(false)}>Correct fixture</button><button aria-pressed={flawed} onClick={()=>reset(true)}>Flawed fixture</button></div>
 <p>Focus Actions. Press <kbd>Enter</kbd>, <kbd>Esc</kbd>, then immediately <kbd>Enter</kbd> again. Standard motion models an 800 ms exit window.</p>
 <div className="stage"><button ref={trigger} id="actions" aria-haspopup="menu" aria-expanded={open} aria-controls={open?'action-menu':undefined}
 onClick={()=>open?close():show()} onKeyDown={e=>{if(open&&e.key==='Escape'){e.preventDefault();close();}}}>Actions <span aria-hidden="true">▾</span></button>
 {!open&&exiting&&!reduce&&<div className="exit-ghost" aria-hidden="true">Rename</div>}
 {open&&<div role="menu" id="action-menu" aria-labelledby="actions" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();close();}else if(['ArrowDown','ArrowUp','Home','End'].includes(e.key)){e.preventDefault();item.current?.focus();}}}><button ref={item} role="menuitem" tabIndex={-1} onClick={close}>Rename</button></div>}
 </div></section>
 <section className="panel"><div className="bar"><h2>Focus trace</h2><button onClick={()=>reset(flawed)}>Reset trace</button></div>
 {steps.length?<ol>{steps.map((s,i)=><li key={i}><strong>{s.action}</strong><span>Focus: {s.focus}</span><b className={s.pass?'pass':'fail'}>{s.pass?'Pass':'Fail'}</b></li>)}</ol>:<p>No steps yet. Start by opening Actions.</p>}</section>
 <footer>Synthetic single-item menu. The flawed fixture models a stale exit guard, not a production library bug. Change the OS or browser reduced-motion preference to compare.</footer></main>
}
createRoot(document.getElementById('root')!).render(<App/>);
