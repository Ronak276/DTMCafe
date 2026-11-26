import React from 'react'
import {Link} from 'react-router-dom'
import {ClipboardCheck,FileText,FolderOpen,Layers3} from 'lucide-react'
import {Page,Row} from '@/components/page'
import {Button} from '@/components/ui/button'
import {Card} from '@/components/ui/card'
import {useDemo} from '@/lib/demo'
import {money} from '@/lib/catalog'

export function Projects({view='list'}){
  const {data}=useDemo()
  if(view==='empty')return <Page title="My projects" back="/projects"><Card><FolderOpen/><h2>No projects yet</h2><p>Projects appear here once your work with DTM Cafe begins.</p><Button asChild><Link to="/services">Explore services</Link></Button></Card></Page>
  if(view==='list')return <Page title="My projects" subtitle="Follow work and manage approvals."><div className="rows"><Row icon={Layers3} title={data.project.name} subtitle={data.project.status} to="/projects/website"/><Row icon={FileText} tone="lavender" title={data.proposal.name} subtitle={data.proposal.status} to="/projects/proposal"/></div></Page>
  if(view==='proposal')return <Page back="/projects" title={data.proposal.name} subtitle="Project proposal"><Card><h2>Scope of work</h2><p>One planning call, up to three hours of photography and 25 edited images.</p><div className="split"><span>Total</span><strong>{money(data.proposal.amount)}</strong></div><div className="split"><span>Deposit</span><strong>{money(data.proposal.deposit)}</strong></div></Card><Button asChild className="wide"><Link to={data.proposal.status==='Deposit paid'?'/projects/receipt':'/flow/deposit/1'}>{data.proposal.status==='Deposit paid'?'View receipt':'Review and accept'}</Link></Button></Page>
  if(view==='receipt')return <Page back="/projects/proposal" title="Deposit receipt" subtitle="Demo payment"><Card><h2>{money(data.proposal.deposit)}</h2><p>{data.proposal.name}</p><strong>{data.proposal.status}</strong></Card></Page>
  if(view==='deliverables')return <Page back="/projects/website" title="Deliverables"><Card><FolderOpen/><h2>Project files</h2><p>{data.project.status==='Approved'?'Your approved homepage summary is ready.':'Files will be available after approval.'}</p>{data.project.status==='Approved'&&<Button asChild><a download="studio-bloom-summary.txt" href="data:text/plain,Studio%20Bloom%20website%20%E2%80%94%20approved%20homepage%20design">Download sample summary</a></Button>}</Card></Page>
  if(view==='milestone')return <Page back="/projects/website" title={data.project.milestone} subtitle={data.project.status}><Card><h2>Homepage concept</h2><p>Review the direction for Studio Bloom’s new website.</p></Card><Button asChild className="wide"><Link to="/flow/approval/1">Preview work</Link></Button></Page>
  return <Page back="/projects" title={data.project.name} subtitle="Website design"><Card className="sage"><h2>{data.project.milestone}</h2><p>{data.project.status}</p></Card><div className="rows"><Row icon={ClipboardCheck} title="Current milestone" to="/projects/website/milestone"/><Row icon={FolderOpen} title="Final deliverables" to="/projects/website/deliverables"/></div></Page>
}
