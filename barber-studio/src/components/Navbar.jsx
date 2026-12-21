import React,{useState} from 'react';
import Brand from './Brand';
export default function Navbar({onBook}){
 const [open,setOpen]=useState(false);
 const links=[['Servizi','servizi'],['Il salone','salone'],['Galleria','galleria'],['Contatti','contatti']];
 return <header className="header"><div className="nav wrap"><Brand/><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu di navigazione">{open?'✕':'☰'}</button><nav className={open?'nav-links open':'nav-links'}>{links.map(([label,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}<button className="button nav-mobile" onClick={()=>{setOpen(false);onBook()}}>Prenota</button></nav><button className="button nav-book" onClick={()=>onBook()}>Prenota un appuntamento</button></div></header>
}
