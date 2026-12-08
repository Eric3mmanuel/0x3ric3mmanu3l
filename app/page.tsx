import Link from "next/link";
import { ArrowRight, ArrowUpRight, Blocks, Code2, Cpu, ShieldCheck, Sparkles, Terminal, Workflow } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects, skills } from "@/lib/data";

export default function Home() {
  return <>
    <section style={{position:"relative",overflow:"hidden",padding:"90px 0 76px"}}>
      <div className="grid-bg" style={{position:"absolute",inset:0,pointerEvents:"none"}}/>
      <div className="orb" style={{width:360,height:360,background:"rgba(139,98,226,.18)",top:20,right:"-8%"}}/>
      <div className="container hero-layout" style={{position:"relative"}}>
        <div className="hero-copy">
          <div className="tag" style={{marginBottom:24}}><span style={{width:7,height:7,borderRadius:9,background:"#60d6a5",marginRight:8}}/> Open to remote opportunities & scoped freelance work</div>
          <div className="eyebrow">Web3 & Blockchain Developer</div>
          <h1 className="heading" style={{fontSize:"clamp(2.55rem,6vw,5.15rem)",margin:"18px 0 20px"}}>Building for a <span className="gradient-text">decentralized</span> tomorrow.</h1>
          <p className="muted" style={{fontSize:"1.12rem",lineHeight:1.85,maxWidth:650}}>I&apos;m <strong style={{color:"var(--text)"}}>0x3ric3mmanu3l</strong> — an emerging Web3 engineer focused on smart contracts, DeFi and full-stack decentralized applications. I enjoy turning complex blockchain ideas into useful, accessible product experiences.</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginTop:30}}>
            <Link href="/projects" className="btn btn-primary">Explore my work <ArrowRight size={17}/></Link>
            <Link href="/contact" className="btn btn-secondary">Let&apos;s collaborate <ArrowUpRight size={17}/></Link>
          </div>
          <div style={{display:"flex",gap:25,flexWrap:"wrap",marginTop:38}}>
            {[["01","Smart contracts"],["02","DeFi & dApps"],["03","Web3 interfaces"]].map(([n,t])=><div key={n}><div className="font-display" style={{color:"var(--orange)",fontSize:".78rem"}}>{n}</div><div style={{fontWeight:900,marginTop:5}}>{t}</div></div>)}
          </div>
        </div>
        <div className="code-window hero-code" style={{position:"relative",maxWidth:490,width:"100%"}}>
          <div className="code-bar"><i className="code-dot"/><i className="code-dot" style={{background:"#f4d36c"}}/><i className="code-dot" style={{background:"#69c99b"}}/><span className="muted" style={{fontSize:".72rem",marginLeft:8}}>developer.ts</span></div>
          <div className="code-content">
            <div><span className="code-purple">const</span> developer = {"{"}</div>
            <div style={{paddingLeft:18}}>name: <span className="code-orange">&quot;0x3ric3mmanu3l&quot;</span>,</div>
            <div style={{paddingLeft:18}}>focus: [</div>
            <div style={{paddingLeft:36}}><span className="code-orange">&quot;Smart Contracts&quot;</span>,</div>
            <div style={{paddingLeft:36}}><span className="code-orange">&quot;DeFi Engineering&quot;</span>,</div>
            <div style={{paddingLeft:36}}><span className="code-orange">&quot;Full-stack dApps&quot;</span></div>
            <div style={{paddingLeft:18}}>],</div>
            <div style={{paddingLeft:18}}>mindset: <span className="code-orange">&quot;Build. Test. Learn.&quot;</span>,</div>
            <div style={{paddingLeft:18}}>status: <span style={{color:"#55c99a"}}>&quot;Shipping projects&quot;</span></div>
            <div>{"};"}</div>
            <div style={{marginTop:18,color:"var(--purple)"}}>▍ <span className="muted">// The future is composable.</span></div>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",borderTop:"1px solid var(--line)",padding:"13px 20px",fontSize:".72rem"}}><span className="muted">EVM • Solidity • TypeScript</span><span style={{color:"var(--orange)"}}>● BUILDING</span></div>
        </div>
      </div>
    </section>

    <section className="section" style={{background:"var(--surface)"}}>
      <div className="container">
        <SectionHeading eyebrow="What I work on" title="Engineering at the edge of Web3" description="My interests sit where blockchain infrastructure meets real product experiences — from contract logic to the interfaces people actually use."/>
        <div className="grid md:grid-cols-3" style={{gap:18}}>
          {[
            [Blocks,"Smart Contract Development","Writing and testing EVM smart contracts with a focus on readable code, established patterns and clear behaviour."],
            [Workflow,"DeFi & Protocol Concepts","Exploring token mechanics, staking, lending, governance and the building blocks behind decentralized finance."],
            [Code2,"Full-Stack dApps","Creating responsive interfaces that connect wallets, read blockchain data and guide users through on-chain actions."]
          ].map(([Icon,title,desc]:any)=><article className="panel card-hover" key={title} style={{padding:25}}>
            <div style={{width:48,height:48,borderRadius:14,display:"grid",placeItems:"center",background:"color-mix(in srgb, var(--purple) 13%, transparent)",color:"var(--purple)"}}><Icon size={23}/></div>
            <h3 className="heading" style={{fontSize:"1.05rem",margin:"22px 0 10px"}}>{title}</h3><p className="muted" style={{lineHeight:1.8,margin:0}}>{desc}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="section"><div className="container">
      <SectionHeading eyebrow="Selected work" title="Projects built to demonstrate the craft" description="A growing collection of practical builds, experiments and technical explorations. Each project page explains the problem, approach and technologies involved."/>
      <div className="grid md:grid-cols-3" style={{gap:18}}>{projects.slice(0,3).map(p=><ProjectCard key={p.slug} project={p}/>)}</div>
      <div style={{textAlign:"center",marginTop:32}}><Link href="/projects" className="btn btn-secondary">View all projects <ArrowUpRight size={16}/></Link></div>
    </div></section>

    <section className="section" style={{background:"var(--surface)"}}><div className="container">
      <SectionHeading eyebrow="Technology" title="Tools I use to build and learn" description="A practical toolkit spanning frontend engineering, EVM development and the infrastructure around decentralized products."/>
      <div className="grid md:grid-cols-3" style={{gap:14}}>{skills.map(s=><div className="panel" key={s.name} style={{padding:20,boxShadow:"none"}}><div style={{display:"flex",justifyContent:"space-between",gap:10}}><strong>{s.name}</strong><span className="eyebrow" style={{fontSize:".58rem",letterSpacing:".08em"}}>{s.level}</span></div><p className="muted" style={{margin:"10px 0 0",fontSize:".9rem"}}>{s.tools}</p></div>)}</div>
      <p className="muted" style={{fontSize:".82rem",marginTop:20}}>Skills are presented as areas of focus and active development; proficiency grows through hands-on projects and review.</p>
    </div></section>

    <section className="section"><div className="container"><div className="panel" style={{padding:"clamp(28px,6vw,60px)",position:"relative",overflow:"hidden"}}>
      <div className="orb" style={{width:260,height:260,background:"rgba(255,179,107,.13)",right:-60,top:-100}}/>
      <div style={{position:"relative",maxWidth:720}}><div className="eyebrow">Have an idea?</div><h2 className="heading" style={{fontSize:"clamp(1.8rem,4vw,3.1rem)",margin:"14px 0"}}>Let&apos;s turn a blockchain idea into something people can use.</h2><p className="muted" style={{lineHeight:1.8}}>I&apos;m interested in remote engineering opportunities, open-source collaboration and well-scoped freelance projects.</p><Link href="/contact" className="btn btn-primary" style={{marginTop:15}}>Start a conversation <ArrowUpRight size={17}/></Link></div>
    </div></div></section>
  </>;
}