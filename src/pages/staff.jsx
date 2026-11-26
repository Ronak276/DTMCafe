import React from 'react'
import {Link,Navigate,useParams} from 'react-router-dom'
import {CalendarDays,Inbox,Layers3,UserRound} from 'lucide-react'
import {Page,Row} from '@/components/page'
import {Card} from '@/components/ui/card'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {useDemo} from '@/lib/demo'
import {services} from '@/lib/catalog'

export function Account({staff=false}){
  const {data,update}=useDemo()
  const switchTo=staff?'customer':'staff'
  return <Page title={staff?'Staff account':'Account'} subtitle="DTM Cafe prototype"><Card><Row icon={UserRound} title={staff?'DTM team member':'Jordan Davis'} subtitle={staff?'Staff view':'Client & shopper view'}/></Card>
  {!staff&&<><h2>Appointments</h2>{data.bookings.length?data.bookings.map(booking=><Card key={booking.id}><strong>{services.find(item=>item.id===booking.service)?.name}</strong><p>{booking.date} at {booking.time} CT</p><Button asChild variant="outline"><Link to={"/flow/reschedule/1?booking="+booking.id}>Reschedule</Link></Button><Button variant="outline" onClick={()=>update(state=>({bookings:state.bookings.filter(item=>item.id!==booking.id)}))}>Cancel demo booking</Button></Card>):<p className="subtitle">No appointments booked yet.</p>}</>}
  <Button asChild className="wide"><Link to={staff?'/home':'/staff/leads'} onClick={()=>update({role:switchTo})}>Switch to {switchTo} view</Link></Button></Page>
}
const seed={id:'sample',name:'Jordan Davis',service:'media',email:'jordan@example.com',status:'New enquiry'}
export function Staff({view}){
  const {id}=useParams()
  const {data,update}=useDemo()
  const list=data.leads.some(lead=>lead.id===seed.id)?data.leads:[...data.leads,seed]
  const lead=list.find(item=>item.id===id)
  function editLead(change){
    update(state=>({leads:state.leads.some(item=>item.id===id)?state.leads.map(item=>item.id===id?{...item,...change}:item):[...state.leads,{...lead,...change}]}))
  }
  if(view==='lead'){
    if(!lead)return <Navigate to="/staff/leads" replace/>
    return <Page back="/staff/leads" title={lead.name} subtitle={lead.status}>
      <Card><h2>Enquiry</h2><p>{services.find(item=>item.id===lead.service)?.name||'Callback'}</p><p>{lead.email||lead.phone}</p>{lead.brief&&<p>{lead.brief}</p>}{lead.followup&&<p>Follow-up: {lead.followup}</p>}</Card>
      <Card><form className="fields" onSubmit={event=>{event.preventDefault();editLead({status:'Follow-up scheduled',followup:new FormData(event.currentTarget).get('date')})}}><label>Follow-up date<Input required name="date" type="date"/></label><Button type="submit" variant="outline">Schedule follow-up</Button></form></Card>
      <Button asChild className="wide"><Link to={'/staff/leads/'+id+'/quote'}>Prepare quote</Link></Button>
    </Page>
  }
  if(view==='quote'){
    if(!lead)return <Navigate to="/staff/leads" replace/>
    return <Page back={'/staff/leads/'+id} title="Prepare quote" subtitle={lead.name}>
      <form className="fields" onSubmit={event=>{event.preventDefault();const form=new FormData(event.currentTarget);editLead({status:'Quote sent'});update(state=>({proposal:{...state.proposal,name:String(form.get('title')),amount:Number(form.get('amount')),deposit:Number(form.get('deposit')),status:'Ready to review'}}))}}>
        <label>Project name<Input name="title" defaultValue={data.proposal.name} required/></label>
        <label>Quote total<Input name="amount" type="number" min="1" defaultValue={data.proposal.amount} required/></label>
        <label>Deposit<Input name="deposit" type="number" min="1" defaultValue={data.proposal.deposit} required/></label>
        <Button type="submit">Send demo quote</Button>
        {lead.status==='Quote sent'&&<p role="status">Quote sent to the customer view.</p>}
      </form>
    </Page>
  }
  if(view==='calendar')return <Page title="Calendar" subtitle="Upcoming consultations">{data.bookings.length?data.bookings.map(item=><Row key={item.id} icon={CalendarDays} title={item.name} subtitle={[item.date,item.time].filter(Boolean).join(' · ')}/>):<Card><CalendarDays/><h2>No appointments</h2><p>New demo bookings appear here.</p></Card>}</Page>
  if(view==='projects')return <Page title="Projects" subtitle="Manage milestones and client approvals"><Row icon={Layers3} title={data.project.name} subtitle={data.project.status} to="/staff/projects/website"/><Row icon={Inbox} title={data.proposal.name} subtitle={data.proposal.status}/></Page>
  if(view==='project')return <Page back="/staff/projects" title={data.project.name} subtitle={data.project.status}><Card><div className="fields"><form className="fields" onSubmit={event=>{event.preventDefault();const milestone=new FormData(event.currentTarget).get('milestone');update(state=>({project:{...state.project,milestone,status:'In progress'}}))}}><label>Current milestone<Input required name="milestone" defaultValue={data.project.milestone}/></label><Button type="submit" variant="outline">Save milestone</Button></form><Button onClick={()=>update(state=>({project:{...state.project,status:'Awaiting approval'}}))}>Request approval</Button></div>{data.project.feedback&&<p>{data.project.feedback}</p>}</Card></Page>
  return <Page title="Lead inbox" subtitle="Review enquiries and follow up."><div className="rows">{list.map(item=><Row key={item.id} icon={Inbox} title={item.name} subtitle={item.status} to={'/staff/leads/'+item.id}/>)}</div></Page>
}


