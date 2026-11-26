import React,{useLayoutEffect,useRef,useState} from 'react'
import {NavLink,Outlet,useLocation,useNavigationType} from 'react-router-dom'
import {BriefcaseBusiness, CalendarDays, Compass, House, Inbox, Layers3, ShoppingBag, UserRound, Wifi, BatteryFull, Signal} from 'lucide-react'

const customer=[['Home','/home',House],['Services','/services',Compass],['Projects','/projects',Layers3],['Shop','/shop',ShoppingBag],['Account','/account',UserRound]]
const staff=[['Leads','/staff/leads',Inbox],['Calendar','/staff/calendar',CalendarDays],['Projects','/staff/projects',BriefcaseBusiness],['Account','/staff/account',UserRound]]
export function Brand(){return <img className="brand-logo" src="/images/dtm-cafe-logo.png" alt="DTM Cafe"/>}
export function AppLayout(){
  const {pathname,state}=useLocation()
  const navigationType=useNavigationType()
  const screen=useRef(null)
  const viewport=useRef(null)
  const positions=useRef({})
  const lastPath=useRef(pathname)
  const [scrolled,setScrolled]=useState(false)
  const tabs=pathname.startsWith('/staff')?staff:customer
  const onboarding=pathname.startsWith('/onboarding/')
  const splash=pathname==='/splash'
  const immersive=pathname.startsWith('/flow/')||onboarding||splash||pathname==='/shop/track'||pathname.startsWith('/services')
  useLayoutEffect(()=>{
    const view=viewport.current
    const from=lastPath.current
    lastPath.current=pathname
    const restoredTop=positions.current[pathname]||0
    view.scrollTop=restoredTop
    setScrolled(restoredTop>12)
    if(from===pathname||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
    const fromStep=from.match(/^(.*)\/(\d+)$/)
    const toStep=pathname.match(/^(.*)\/(\d+)$/)
    const previousStep=fromStep&&toStep&&fromStep[1]===toStep[1]&&Number(toStep[2])<Number(fromStep[2])
    const back=state?.motion==='back'||navigationType==='POP'||previousStep
    const tabChange=tabs.some(([,path])=>path===pathname)&&tabs.some(([,path])=>path===from)
    const fromFlow=from.split('/')[2]
    const enteringFlow=pathname.startsWith('/flow/')&&(!from.startsWith('/flow/')||fromFlow!==pathname.split('/')[2])
    const fullScreenEntry=!back&&(pathname==='/home'||enteringFlow||(onboarding&&from==='/splash'))
    const offset=fullScreenEntry?view.clientHeight+view.scrollTop:tabChange?18:back?-94:112
    const animation=screen.current.animate(
      [{transform:'translateY('+offset+'px)',opacity:fullScreenEntry?1:0.15},{transform:'translateY(0)',opacity:1}],
      {duration:fullScreenEntry?500:tabChange?280:360,easing:fullScreenEntry?'cubic-bezier(.22,.68,.28,1)':'cubic-bezier(.19,1,.22,1)'}
    )
    return ()=>animation.cancel()
  },[pathname,state,navigationType,tabs,onboarding])
  return <main className="desktop">
    <div className="phone-shell">
      <span className="phone-key phone-key-silent" aria-hidden="true"/>
      <span className="phone-key phone-key-volume-up" aria-hidden="true"/>
      <span className="phone-key phone-key-volume-down" aria-hidden="true"/>
      <span className="phone-key phone-key-power" aria-hidden="true"/>
      <div className={onboarding?"phone phone-onboarding":pathname==="/home"?(scrolled?"phone phone-home is-scrolled":"phone phone-home"):"phone"}>
        {!splash&&<div className="device-top"><span>9:41</span><i/><span className="status-icons"><Signal size={13}/><Wifi size={13}/><BatteryFull size={16}/></span></div>}
        <div ref={viewport} className={'viewport '+(splash?'splash-viewport':immersive?'immersive':'')} onScroll={event=>{const top=event.currentTarget.scrollTop;positions.current[lastPath.current]=top;setScrolled(top>12)}}>
          <div className="screen-content" ref={screen}><Outlet/></div>
        </div>
        {!immersive&&<><div className="tab-bar-fade" aria-hidden="true"/><nav className="tab-bar" aria-label="Main navigation">{tabs.map(([name,to,Icon])=><NavLink key={to} to={to} end={to==='/home'}><span><Icon size={20}/></span>{name}</NavLink>)}</nav></>}
        <div id="sheet-root"/>{!splash&&<div className="home-indicator"/>}
      </div>
    </div>
  </main>
}



