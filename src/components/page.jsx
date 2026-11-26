import React from 'react'
import {Link} from 'react-router-dom'
import {ChevronLeft,ChevronRight} from 'lucide-react'
import {Button} from './ui/button'

export function Page({title,subtitle,back,inlineBack=false,className='',children}) {
  return <section className={'page '+className}>
    {back&&inlineBack?<div className="page-head-row"><Button asChild variant="ghost" className="back-inline" aria-label="Back"><Link to={back} state={{motion:"back"}}><ChevronLeft size={22}/></Link></Button><div className="page-head-copy"><h1>{title}</h1>{subtitle&&<p className="subtitle">{subtitle}</p>}</div></div>:<>{back&&<Button asChild variant="ghost" className="back"><Link to={back} state={{motion:"back"}}><ChevronLeft size={18}/>Back</Link></Button>}<h1>{title}</h1>{subtitle&&<p className="subtitle">{subtitle}</p>}</>}
    {children}
  </section>
}
export function Row({icon:Icon,title,subtitle,to,tone='sage',children}) {
  const content=<><span className={'row-icon '+tone}>{Icon&&<Icon size={20}/>}</span><span className="row-copy"><strong>{title}</strong>{subtitle&&<small>{subtitle}</small>}</span>{children}{to&&<ChevronRight size={18}/>}</>
  return to?<Link className="row" to={to}>{content}</Link>:<div className="row">{content}</div>
}

