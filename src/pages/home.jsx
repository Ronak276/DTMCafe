import React,{useEffect,useState} from 'react'
import {Link,Navigate,useNavigate,useParams} from 'react-router-dom'
import {ArrowRight,CalendarDays,ChevronDown,ChevronRight,Compass,Layers3,ShoppingBag,Sparkles} from 'lucide-react'
import {Brand} from '@/layouts/app-layout'
import {Button} from '@/components/ui/button'
import {Row} from '@/components/page'
import {money,products,services} from '@/lib/catalog'
import {useDemo} from '@/lib/demo'


const intro=[
  {title:'Give your ideas a place to start.',label:'EXPLORE SERVICES',image:'studio',text:'Get matched with the right business, creative or technology service.',icon:Compass},
  {title:'See your project take shape.',label:'MY PROJECTS',image:'projects',text:'Follow milestones, review work and find your final files.',icon:Layers3},
  {title:'Your next coffee starts here.',label:'DTM SHOP',image:'shop',text:'Explore specialty coffee and everyday essentials.',icon:ShoppingBag}
]
export function Splash(){

  const navigate=useNavigate()
  useEffect(()=>{const timer=setTimeout(()=>navigate('/onboarding/1',{replace:true}),1400);return()=>clearTimeout(timer)},[navigate])
  return <div className="splash"><Brand/></div>
}
export function Onboarding(){
  const {step}=useParams()
  const index=Number(step)-1
  const item=intro[index]

  const navigate=useNavigate()
  const finish=()=>navigate('/home',{replace:true})
  if(!item)return <Navigate to="/onboarding/1" replace/>
  const Icon=item.icon
  return <section className="onboarding" key={step}>
    <div className="intro-visual">
      <picture className="intro-media">
        <source media="(prefers-reduced-motion: no-preference)" srcSet={'/images/'+item.image+'-onboarding.gif'}/>
        <img src={'/images/'+item.image+'.png'} alt="" fetchPriority="high"/>
      </picture>
      <header className="split intro-header"><Brand/><Button variant="ghost" onClick={finish}>Skip</Button></header>
      <span className="intro-tag"><Icon size={16}/>{item.label}</span>
    </div>
    <div className="intro-panel">
      <div className="dots" aria-label={'Step '+step+' of 3'}>{intro.map((entry,i)=><i key={entry.title} className={i===index?'active':''}/>)}</div>
      <h1>{item.title}</h1>
      <p>{item.text}</p>
      <div className="actions">
        {index>0&&<Button asChild variant="outline"><Link to={'/onboarding/'+index} state={{motion:'back'}}>Previous</Link></Button>}
        {index===2?<Button onClick={finish}>Get started <ArrowRight size={18}/></Button>:<Button asChild><Link to={'/onboarding/'+(index+2)}>Next <ArrowRight size={18}/></Link></Button>}
      </div>
    </div>
  </section>
}
const heroSlides=[
  {src:'/images/studio.png',gif:'/images/studio-onboarding.gif',alt:'DTM Cafe creative studio'},
  {src:'/images/projects.png',gif:'/images/projects-onboarding.gif',alt:'Project collaboration'},
  {src:'/images/shop.png',gif:'/images/shop-onboarding.gif',alt:'DTM Cafe specialty coffee'},
  {src:'/images/services/media.webp',alt:'Photography and media production'},
  {src:'/images/services/digital.webp',alt:'Digital design and technology'}
]

const homeFaqs = [
  ['How do I get started?', 'Book a consultation and share what you’re working on, where you want to go, and what kind of help you need.'],
  ['Can I come with just an idea?', 'Yes. DTM Cafe can help you work through the concept, branding, and early steps toward a launch.'],
  ['Can DTM Cafe help an existing business?', 'Yes. The team can review your current setup and help prioritize improvements to your website, marketing, or business tools.']
]

export function Home(){
  const {data}=useDemo()
  const [activeSlide,setActiveSlide]=useState(0)
  const appointment=data.bookings[0]
  const featured=products.slice(1,4)
  useEffect(()=>{
    const timer=setInterval(()=>setActiveSlide(current=>(current+1)%heroSlides.length),4200)
    return()=>clearInterval(timer)
  },[])
  return <section className="page home">
    <div className="home-header-wrap"><header className="split home-header"><Brand/><Link className="avatar" to="/account" aria-label="Account">JD</Link></header></div>
    <div className="hero">
      <div className="hero-media" aria-hidden="true">
        {heroSlides.map((slide,i)=><picture key={slide.src} className={i===activeSlide?'hero-slide active':'hero-slide'}>
          {slide.gif&&<source media="(prefers-reduced-motion: no-preference)" srcSet={slide.gif}/>}
          <img src={slide.src} alt="" loading={i===0?'eager':'lazy'}/>
        </picture>)}
      </div>
      <div className="hero-content"><h1>Bring your<br/>ideas to life<span>.</span></h1><p>Business, tech and creative expertise for your next move.</p><Button asChild><Link to="/flow/booking/1">Book a consultation <ArrowRight size={16}/></Link></Button></div>
      <div className="hero-dots" aria-label="Hero slides">
        {heroSlides.map((slide,i)=><button key={slide.src} type="button" className={i===activeSlide?'active':''} aria-label={'Slide '+(i+1)} aria-pressed={i===activeSlide} onClick={()=>setActiveSlide(i)}/>)}
      </div>
    </div>
    <div className="home-content">
      <div className="quick-actions">
        <Link to="/flow/recommend/1" className="quick sage"><Sparkles size={19}/><strong>Find my service</strong><ChevronRight size={16}/></Link>
        <Link to="/projects" className="quick lavender"><Layers3 size={19}/><strong>My projects</strong><ChevronRight size={16}/></Link>
      </div>
      <section className="home-section" aria-labelledby="home-activity">
        <div className="section-heading"><h2 id="home-activity">Your activity</h2></div>
        <div className="home-activity-panel">
          <Row icon={Layers3} tone="lavender" title={data.project.name} subtitle={data.project.status} to="/projects/website"/>
          <Row icon={CalendarDays} title="Appointments" subtitle={appointment?[appointment.date,appointment.time].filter(Boolean).join(' · '):'No appointments booked'} to="/account"/>
        </div>
      </section>
      <section className="home-section" aria-labelledby="home-services">
        <div className="split section-heading"><h2 id="home-services">Explore services</h2><Link to="/services">View all <ChevronRight size={15}/></Link></div>
        <div className="home-services">
          {services.slice(0,4).map(({id,name,icon:Icon})=><Link className="home-service" key={id} to={'/services/'+id}>
            <span className="home-service-icon"><Icon size={18}/></span><ChevronRight className="home-service-arrow" size={15}/>
            <strong>{name}</strong>
          </Link>)}
        </div>
      </section>
      <section className="home-section" aria-labelledby="home-media">
        <div className="section-heading"><h2 id="home-media">Photography &amp; media</h2></div>
        <Link className="home-media-card" to="/services/media">
          <img src="/images/services/media.webp" alt="" loading="lazy"/>
          <span>
            <strong>Plan your next shoot</strong>
            <small>Event photography, business videos, podcasts, and editing.</small>
          </span>
          <ChevronRight size={17}/>
        </Link>
      </section>
      <section className="home-section" aria-labelledby="home-shop">
        <div className="split section-heading"><h2 id="home-shop">Featured in the shop</h2><Link to="/shop">Shop all <ChevronRight size={15}/></Link></div>
        <Link className="home-shop-feature" to="/shop/coffee">
          <img src="/images/pam-gant-showtyme.webp" alt="" width="640" height="800" loading="lazy"/>
          <span><strong>Pam Gant Mushroom Coffee</strong><small>View product <ChevronRight size={14}/></small></span>
        </Link>
        <div className="home-products">
          {featured.map(product=><Link className="home-product" key={product.id} to={'/shop/'+product.id}>
            <img src={'/images/shop/'+product.id+'.jpg'} alt="" loading="lazy"/>
            <strong>{product.name}</strong>
            <small>{money(product.price)}</small>
          </Link>)}
        </div>
      </section>
      <section className="home-section" aria-labelledby="home-faq">
        <div className="section-heading"><h2 id="home-faq">Frequently asked questions</h2></div>
        <div className="home-faq">
          {homeFaqs.map(([question,answer])=><details key={question} name="home-faq-items">
            <summary>{question}<ChevronDown size={16}/></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </section>
    </div>
  </section>
}



