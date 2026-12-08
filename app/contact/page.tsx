import { Mail, Github, Linkedin, MapPin, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
export const metadata = {title:"Contact | 0x3ric3mmanu3l"};
export default function Contact(){return <div className="container section">
  <SectionHeading eyebrow="Contact" title="Have a challenge worth building?" description="I’m open to remote opportunities, open-source collaboration and freelance projects with clear goals and scope."/>
  <div className="grid md:grid-cols-5" style={{gap:22}}>
    <div className="md:col-span-2" style={{display:"grid",gap:13,alignContent:"start"}}>
      <div className="panel" style={{padding:22,boxShadow:"none"}}><div style={{color:"var(--purple)"}}><Mail size={22}/></div><strong style={{display:"block",marginTop:12}}>Email</strong><a className="muted" href="mailto:hello@example.com">hello@example.com</a><p className="muted" style={{fontSize:".8rem"}}>Replace with your professional email.</p></div>
      <a className="panel" style={{padding:22,boxShadow:"none",display:"flex",gap:12,alignItems:"center"}} href="https://github.com/" target="_blank" rel="noreferrer"><Github color="var(--purple)"/> <span><strong>GitHub</strong><span className="muted" style={{display:"block",fontSize:".85rem"}}>Code and project repositories</span></span><ArrowUpRight size={15}/></a>
      <a className="panel" style={{padding:22,boxShadow:"none",display:"flex",gap:12,alignItems:"center"}} href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin color="var(--purple)"/> <span><strong>LinkedIn</strong><span className="muted" style={{display:"block",fontSize:".85rem"}}>Professional profile</span></span><ArrowUpRight size={15}/></a>
      <div className="panel" style={{padding:22,boxShadow:"none",display:"flex",gap:12}}><MapPin color="var(--purple)"/><span><strong>Based in Kenya</strong><span className="muted" style={{display:"block",fontSize:".85rem"}}>Available for remote collaboration</span></span></div>
    </div>
    <div className="panel md:col-span-3" style={{padding:26}}>
      <h2 className="heading" style={{fontSize:"1.3rem",marginTop:0}}>Start a conversation</h2>
      <p className="muted" style={{lineHeight:1.7}}>This starter form opens your email app with the details filled in. Update the destination email in the code before publishing.</p>
      <form action="mailto:hello@example.com" method="post" encType="text/plain" style={{display:"grid",gap:14}}>
        <label><span className="muted" style={{display:"block",fontWeight:800,marginBottom:7}}>Your name</span><input name="Name" placeholder="Your name" required/></label>
        <label><span className="muted" style={{display:"block",fontWeight:800,marginBottom:7}}>Email address</span><input type="email" name="Email" placeholder="you@example.com" required/></label>
        <label><span className="muted" style={{display:"block",fontWeight:800,marginBottom:7}}>What would you like to discuss?</span><input name="Topic" placeholder="Remote role, dApp, smart contract..." /></label>
        <label><span className="muted" style={{display:"block",fontWeight:800,marginBottom:7}}>Project details</span><textarea name="Message" rows={5} placeholder="Tell me about the opportunity or project..." required/></label>
        <button className="btn btn-primary" type="submit">Prepare email <ArrowUpRight size={16}/></button>
      </form>
      <p className="muted" style={{fontSize:".78rem",marginBottom:0}}>For a production contact form, connect a service such as Resend, Formspree or your own API route and add spam protection.</p>
    </div>
  </div>
</div>}