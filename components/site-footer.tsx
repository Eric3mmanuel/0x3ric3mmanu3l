"use client";
import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
export function SiteFooter() {
  return <footer style={{borderTop:"1px solid var(--line)",padding:"42px 0 26px",background:"var(--surface)"}}>
    <div className="container">
      <div style={{display:"flex",justifyContent:"space-between",gap:30,flexWrap:"wrap"}}>
        <div style={{maxWidth:420}}>
          <div className="font-display" style={{fontWeight:900,fontSize:"1.1rem"}}>0x3ric3mmanu3l<span style={{color:"var(--purple)"}}>.</span></div>
          <p className="muted" style={{lineHeight:1.8}}>Exploring the intersection of smart contracts, decentralized applications and human-centred product experiences.</p>
        </div>
        <div style={{display:"flex",gap:14,alignItems:"flex-start"}}>
          <a className="tag" href="https://github.com/" target="_blank" rel="noreferrer"><Github size={15}/> GitHub</a>
          <a className="tag" href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin size={15}/> LinkedIn</a>
          <a className="tag" href="mailto:hello@example.com"><Mail size={15}/> Email</a>
        </div>
      </div>
      <div style={{borderTop:"1px solid var(--line)",marginTop:30,paddingTop:18,display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}} className="muted">
        <small>© {new Date().getFullYear()} 0x3ric3mmanu3l. Built for the decentralized future.</small>
        <Link href="/contact" className="nav-link">Start a conversation <ArrowUpRight size={13}/></Link>
      </div>
    </div>
  </footer>;
}