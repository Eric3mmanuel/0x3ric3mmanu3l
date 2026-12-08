import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export default async function ProjectDetail({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const p=projects.find(x=>x.slug===slug); if(!p) notFound();
  return <div className="container section" style={{maxWidth:900}}>
    <Link href="/projects" className="nav-link" style={{display:"inline-flex",alignItems:"center",gap:8,marginBottom:28}}><ArrowLeft size={16}/> All projects</Link>
    <div className="eyebrow">{p.type} · {p.status}</div><h1 className="heading" style={{fontSize:"clamp(2.2rem,5vw,4rem)",margin:"15px 0"}}>{p.name}</h1><p className="muted" style={{fontSize:"1.12rem",lineHeight:1.9,maxWidth:760}}>{p.description}</p>
    <div className="panel" style={{padding:28,marginTop:30}}>
      <div style={{height:240,borderRadius:16,display:"grid",placeItems:"center",background:"radial-gradient(circle, color-mix(in srgb, var(--purple) 30%, transparent), var(--surface-2))",marginBottom:26}}><span className="font-display gradient-text" style={{fontSize:"clamp(3rem,10vw,6rem)",fontWeight:900}}>{p.name.split(" ").map(w=>w[0]).join("").slice(0,3)}</span></div>
      <div className="grid md:grid-cols-2" style={{gap:25}}>
        <div><h2 className="heading" style={{fontSize:"1.15rem"}}>Project objective</h2><p className="muted" style={{lineHeight:1.8}}>Demonstrate an end-to-end understanding of the product flow, the on-chain or API components involved, and the user experience needed to make the feature understandable.</p></div>
        <div><h2 className="heading" style={{fontSize:"1.15rem"}}>What this build explores</h2><ul className="muted" style={{lineHeight:2,paddingLeft:20}}><li>Core user journeys and interface states</li><li>Contract or data integration patterns</li><li>Validation, errors and transaction feedback</li><li>Testing notes and technical documentation</li></ul></div>
      </div>
      <h2 className="heading" style={{fontSize:"1.15rem",marginTop:18}}>Technology</h2><div style={{display:"flex",gap:8,flexWrap:"wrap",marginTop:12}}>{p.stack.map(x=><span className="tag" key={x}>{x}</span>)}</div>
      <div style={{padding:16,background:"var(--surface-2)",borderRadius:12,marginTop:25}}><strong>Transparency note</strong><p className="muted" style={{margin:"6px 0 0",lineHeight:1.7}}>This page is a structured portfolio case-study template. Replace this text with your actual implementation details, repository link, demo URL, test coverage and lessons learned once the project is built. Do not claim features that are not implemented.</p></div>
    </div>
    <Link href="/contact" className="btn btn-primary" style={{marginTop:24}}>Discuss a project <ArrowUpRight size={16}/></Link>
  </div>;
}