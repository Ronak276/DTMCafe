import React,{useEffect,useRef,useState} from 'react'
import {Link,Navigate,useNavigate,useParams,useSearchParams} from 'react-router-dom'
import {Check,ChevronLeft,CreditCard} from 'lucide-react'
import {Button} from '@/components/ui/button'
import {Card} from '@/components/ui/card'
import {Input} from '@/components/ui/input'
import {Sheet} from '@/components/ui/sheet'
import {services} from '@/lib/catalog'
import {useDemo} from '@/lib/demo'
import {flows} from '@/flows/definitions'

const briefLabels={strategy:'Business stage',digital:'Existing website or platform',media:'Event date and location',security:'Team size and training goals',product:'Product or brand concept',automation:'Current tools and follow-up process',entertainment:'Event format and target audience'}
const times=['10:00 AM','11:30 AM','2:00 PM']
function Fields({fields,draft,change}){
  return <div className="fields">{fields.map(({key,label,type='text'})=><label key={key}>{label}{type==='textarea'?<textarea name={key} className="input" required defaultValue={draft[key]||''} onInput={event=>change(key,event.currentTarget.value)} />:<Input name={key} type={type} required defaultValue={draft[key]||''} onInput={event=>change(key,event.currentTarget.value)} />}</label>)}</div>
}
function Choices({options,value,onChange}){
  return <div className="choices">{options.map(([key,label])=><button type="button" key={key} className={'choice '+(value===key?'selected':'')} aria-pressed={value===key} onClick={()=>onChange(key)}>{label}{value===key&&<Check size={18}/>}</button>)}</div>
}
export function FlowRoute(){
  const {flow}=useParams()
  return flows[flow]?<Flow key={flow} name={flow}/>:<Navigate to="/home" replace/>
}
function Flow({name}){
  const {step}=useParams()
  const [query]=useSearchParams()
  const navigate=useNavigate()
  const {data,update}=useDemo()
  const config=flows[name]
  const index=Number(step)-1
  const screen=config.steps[index]
  const appointment=data.bookings.find(item=>item.id===query.get('booking'))
  const [draft,setDraft]=useState(()=>({service:query.get('service')||'',payment:'success',...(name==='reschedule'?appointment:{})}))
  const [error,setError]=useState('')
  const [open,setOpen]=useState(false)
  const previous=useRef(index)
  const completing=useRef(false)
  const backward=index<previous.current
  useEffect(()=>{previous.current=index;setError('');setOpen(false)},[index])
  const change=(key,value)=>setDraft(current=>({...current,[key]:value}))
  const href=target=>'/flow/'+name+'/'+target+(name==='reschedule'?'?booking='+query.get('booking'):'')
  if(name==='reschedule'&&!appointment)return <Navigate to="/account" replace/>
  if(!screen)return <Navigate to={href(1)} replace/>
  if(name==='checkout'&&screen.type!=='done'&&!completing.current&&!Object.values(data.cart).some(Boolean))return <Navigate to="/shop/cart" replace/>
  function next(event){
    event.preventDefault()
    if(screen.key&&!draft[screen.key]){setError('Choose an option to continue.');return}
    if(screen.type==='payment'&&draft.payment==='failure'){
      setError('Demo payment declined. Choose the successful test payment to retry.')
      return
    }
    const submitted={...draft,...Object.fromEntries(new FormData(event.currentTarget))}
    setDraft(submitted)
    if(config.steps[index+1]?.type==='done'&&config.commit){
      if(completing.current)return
      completing.current=true
      update(state=>config.commit(submitted,state))
    }
    navigate(href(index+2),{replace:config.steps[index+1]?.type==='done'})
  }
  if(screen.type==='done')return <section className="page completion"><span className="success-icon"><Check size={35}/></span><h1>{screen.title}</h1><p className="subtitle">{screen.text}</p><Button asChild><Link to={screen.to}>{screen.label}</Link></Button></section>
  const recommended=services.find(item=>item.id===draft.goal)||services[0]
  return <section key={step} className={'page flow '+(backward?'backward':'forward')}>
    <header className="split"><Button variant="ghost" asChild><Link to={index?href(index):config.back} state={{motion:"back"}}><ChevronLeft size={18}/>{index?'Previous':'Back'}</Link></Button><span className="step-label">{index+1} / {config.steps.length}</span></header>
    <div className="progress" aria-label={'Step '+(index+1)+' of '+config.steps.length}><i style={{width:((index+1)/config.steps.length*100)+'%'}}/></div>
    <span className="eyebrow">{config.name}</span><h1>{screen.title}</h1>
    <form onSubmit={next} className="flow-form">
      {screen.type==='choice'&&<Choices options={screen.options} value={draft[screen.key]} onChange={value=>change(screen.key,value)}/>}
      {screen.type==='form'&&<Fields fields={screen.fields} draft={draft} change={change}/>}
      {screen.type==='brief'&&<Fields fields={[{key:'brief',label:'Project overview',type:'textarea'},{key:'detail',label:briefLabels[draft.service]||'Key requirements'}]} draft={draft} change={change}/>}
      {screen.type==='times'&&<><p className="subtitle">Sample availability · Central Time</p><Button type="button" variant="outline" onClick={()=>setOpen(true)}>{draft.time||'See available times'}</Button>{name==='booking'&&<Button asChild variant="ghost"><Link to="/flow/callback/1">No slot works? Request a callback</Link></Button>}<Sheet open={open} onOpenChange={setOpen} title="Available times"><Choices options={times.map(time=>[time,time])} value={draft.time} onChange={value=>{change('time',value);setOpen(false)}}/></Sheet></>}
      {screen.type==='review'&&<Card className="summary">{screen.summary(draft,data).map(([label,value])=><div className="split" key={label}><span>{label}</span><strong>{value||'—'}</strong></div>)}</Card>}
      {screen.type==='payment'&&<><Card><CreditCard/><h2>Demo payment</h2><p>Choose a test outcome to see the payment experience.</p></Card><Choices options={ [['success','Test card · successful payment'],['failure','Test card · declined payment']] } value={draft.payment} onChange={value=>{change('payment',value);setError('')}}/></>}
      {screen.type==='recommendation'&&<Card><img className="service-cover" src={'/images/services/'+recommended.id+'.webp'} alt=""/><h2>{recommended.name}</h2><p>{recommended.detail}</p><Button asChild><Link to={'/flow/booking/1?service='+recommended.id}>Book a consultation</Link></Button></Card>}
      {screen.type==='preview'&&<Card className="work-preview"><span>STUDIO BLOOM</span><h2>Room to grow.</h2><p>Homepage concept · Demo preview</p></Card>}
      {screen.type==='feedback'&&(draft.decision==='Revisions requested'?<Fields fields={[{key:'feedback',label:'What should change?',type:'textarea'}]} draft={draft} change={change}/>:<Card><h2>Approve the homepage?</h2><p>The project will show that this milestone is approved.</p></Card>)}
      {error&&<p role="alert" className="error">{error}</p>}
      {screen.type!=='recommendation'&&<footer className="flow-footer"><Button className="wide" type="submit">{screen.type==='payment'?'Simulate payment':config.steps[index+1]?.type==='done'?'Confirm':'Next'}</Button></footer>}
    </form>
  </section>
}






