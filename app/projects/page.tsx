import { SectionHeading } from "@/components/section-heading";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/lib/data";
export const metadata = {title:"Projects | 0x3ric3mmanu3l"};
export default function Projects(){return <div className="container section"><SectionHeading eyebrow="Portfolio" title="Projects, experiments & technical explorations" description="A selection of builds designed to demonstrate my approach to Web3 engineering. Project status is stated clearly so visitors can distinguish completed work from concepts and works in progress."/><div className="grid md:grid-cols-3" style={{gap:18}}>{projects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div>}