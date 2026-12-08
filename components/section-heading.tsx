export function SectionHeading({eyebrow,title,description,center=false}:{eyebrow:string;title:string;description?:string;center?:boolean}) {
  return <div style={{maxWidth:center?760:700,margin:center?"0 auto 42px":"0 0 42px",textAlign:center?"center":"left"}}>
    <div className="eyebrow">{eyebrow}</div>
    <h2 className="heading" style={{fontSize:"clamp(1.8rem,4vw,3rem)",margin:"13px 0"}}>{title}</h2>
    {description && <p className="muted" style={{fontSize:"1.05rem",lineHeight:1.8,margin:0}}>{description}</p>}
  </div>;
}