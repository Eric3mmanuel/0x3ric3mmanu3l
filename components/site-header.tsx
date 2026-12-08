"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Hexagon } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const links = [
  ["/about", "About"], ["/expertise", "Expertise"], ["/projects", "Projects"],
  ["/services", "Services"], ["/insights", "Insights"], ["/contact", "Contact"],
];
export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return <header style={{position:"sticky",top:0,zIndex:50,background:"color-mix(in srgb, var(--bg) 86%, transparent)",backdropFilter:"blur(18px)",borderBottom:"1px solid var(--line)"}}>
    <div className="container" style={{height:76,display:"flex",alignItems:"center",justifyContent:"space-between",gap:20}}>
      <Link href="/" className="font-display" style={{display:"flex",alignItems:"center",gap:9,fontWeight:900,fontSize:".95rem"}}>
        <span style={{display:"grid",placeItems:"center",width:34,height:34,borderRadius:10,background:"var(--purple)",color:"white"}}><Hexagon size={19}/></span>
        <span>0x3ric<span style={{color:"var(--purple)"}}>3mmanu3l</span></span>
      </Link>
      <nav className="hidden md:flex" style={{alignItems:"center",gap:22}}>
        {links.map(([href,label]) => <Link key={href} href={href} className={`nav-link ${path===href || (href==="/projects" && path.startsWith("/projects/")) ? "active" : ""}`}>{label}</Link>)}
      </nav>
      <div style={{display:"flex",alignItems:"center",gap:9}}>
        <ThemeToggle/>
        <Link href="/contact" className="btn btn-primary hidden sm:inline-flex">Let&apos;s talk <span>↗</span></Link>
        <button className="btn btn-secondary md:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-navigation">{open?<X size={18}/>:<Menu size={18}/>}</button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" className="mobile-menu md:hidden" style={{padding:"12px 20px 20px",display:"grid",gap:15}}>
      {links.map(([href,label])=><Link onClick={()=>setOpen(false)} key={href} href={href} className="nav-link">{label}</Link>)}
      <Link onClick={()=>setOpen(false)} href="/contact" className="btn btn-primary">Let&apos;s talk ↗</Link>
    </nav>}
  </header>;
}