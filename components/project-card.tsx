import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export type Project = {slug:string;name:string;type:string;description:string;stack:string[];status:string;number:string;};
export function ProjectCard({project}:{project:Project}) {
  return <article className="panel card-hover" style={{padding:22}}>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:25}}>
      <span className="tag">{project.type}</span><span className="muted" style={{fontFamily:"var(--font-orbitron)",fontSize:".75rem"}}>{project.number}</span>
    </div>
    <div style={{height:145,borderRadius:15,marginBottom:22,position:"relative",overflow:"hidden",display:"grid",placeItems:"center",background:"radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--purple) 35%, transparent), transparent 60%), var(--surface-2)"}}>
      <div className="font-display" style={{fontSize:"clamp(2rem,5vw,3.2rem)",fontWeight:900,color:"var(--purple)",opacity:.9}}>{project.name.split(" ").map(w=>w[0]).join("").slice(0,3)}</div>
      <div style={{position:"absolute",inset:15,border:"1px solid var(--line)",borderRadius:11}}/>
      <div style={{position:"absolute",bottom:8,right:14,color:"var(--muted)",fontSize:".65rem",letterSpacing:".15em"}}>CONCEPT / BUILD</div>
    </div>
    <div className="eyebrow" style={{fontSize:".65rem"}}>{project.status}</div>
    <h3 className="heading" style={{fontSize:"1.15rem",margin:"8px 0"}}>{project.name}</h3>
    <p className="muted" style={{lineHeight:1.7,minHeight:76}}>{project.description}</p>
    <div style={{display:"flex",gap:7,flexWrap:"wrap",margin:"18px 0 22px"}}>{project.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div>
    <Link href={`/projects/${project.slug}`} className="nav-link" style={{display:"inline-flex",alignItems:"center",gap:7}}>Explore project <ArrowUpRight size={16}/></Link>
  </article>;
}