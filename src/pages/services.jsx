import React from 'react'
import {Link,Navigate,useParams} from 'react-router-dom'
import {Camera,Sparkles} from 'lucide-react'
import {Page,Row} from '@/components/page'
import {Button} from '@/components/ui/button'
import {Card} from '@/components/ui/card'
import {services} from '@/lib/catalog'

export function Services(){
  return <Page className="services-page" back="/home" inlineBack title="Explore services" subtitle="Find support for your next move.">
    <div className="service-grid">
      {services.map(service=><Link key={service.id} to={'/services/'+service.id} className="card service-tile">
        <img src={'/images/services/'+service.id+'.webp'} alt="" loading="lazy"/>
        <strong>{service.name}</strong><small>{service.description}</small>
      </Link>)}
    </div>
    <Button asChild className="wide"><Link to="/flow/recommend/1"><Sparkles size={17}/> Find my service</Link></Button>
  </Page>
}
export function ServiceDetail({portfolio=false}){
  const {id}=useParams()
  const service=services.find(item=>item.id===id)
  if(!service)return <Navigate to="/services" replace/>

  return <Page className="service-detail-page" back={portfolio?'/services/'+id:'/services'} title={portfolio?service.work:service.name} subtitle={portfolio?'Sample project':service.description}>
    <img className="service-cover" src={portfolio&&id==='digital'?'/images/projects.png':'/images/services/'+id+'.webp'} alt=""/>
    <p>{portfolio?'An illustrative brief showing the kind of work DTM Cafe can discuss during a consultation.':service.detail}</p>
    {!portfolio&&<Card><h2>How we can help</h2><ul className="service-offers">{service.offers.map(offer=><li key={offer}>{offer}</li>)}</ul></Card>}
    {!portfolio&&<Card><Row icon={Camera} title="See a sample project" subtitle={service.work} to={'/services/'+id+'/portfolio'}/></Card>}
    <Button asChild className="wide"><Link to={'/flow/booking/1?service='+id}>Book a consultation</Link></Button>
    <Button asChild className="wide" variant="outline"><Link to={'/flow/quote/1?service='+id}>Request a quote</Link></Button>
  </Page>
}
