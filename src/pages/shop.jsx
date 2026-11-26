import React,{useEffect,useState} from 'react'
import {Link,Navigate,useParams} from 'react-router-dom'
import {ArrowLeft,CornerUpRight,MapPin,MessageCircle,Navigation,Phone,ShoppingBag} from 'lucide-react'
import {Page,Row} from '@/components/page'
import {Button} from '@/components/ui/button'
import {Card} from '@/components/ui/card'
import {products,money} from '@/lib/catalog'
import {useDemo} from '@/lib/demo'

const categories=['All','Coffee','Wellness','Accessories']
function ProductPhoto({item,className=''}) {
  return <span className={'product-art '+className}><img src={'/images/shop/'+item.id+'.jpg'} alt="" loading={className==='product-detail-art'?'eager':'lazy'}/></span>
}

const deliveryStages=[
  {label:'Preparing',headline:'Preparing your order',eta:'12 mins',tag:'At DTM Cafe',note:'Freshly roasted & packed at DTM Cafe',progress:20,caretDist:'10%'},
  {label:'Picked up',headline:'Order picked up',eta:'8 mins',tag:'On time',note:'Marcus is on the way via W. Fulton St.',progress:48,caretDist:'46%'},
  {label:'On the way',headline:'Arriving soon',eta:'4 mins',tag:'On time',note:'120 ft away · Near Washington St.',progress:78,caretDist:'78%'},
  {label:'Delivered',headline:'Order delivered!',eta:'Arrived',tag:'Completed',note:'Handed over at front door',progress:100,caretDist:'100%'}
]

function TrackDelivery({order}){
  const [stageIndex,setStageIndex]=useState(0)
  const [contactNote,setContactNote]=useState('')
  const orderId=order?.id||'#DTM-9842'
  const itemCount=order?.items?order.items.reduce((sum,item)=>sum+item.quantity,0):2
  const stage=deliveryStages[stageIndex]
  useEffect(()=>{
    const timer=setInterval(()=>setStageIndex(i=>(i+1)%deliveryStages.length),3600)
    return()=>clearInterval(timer)
  },[])
  return <section className="page track-screen">
    <div className="track-top-bar">
      <Link to="/shop" className="track-back" aria-label="Back to shop"><ArrowLeft size={18}/></Link>
      <div className="track-nav-pill">
        <span className="track-nav-icon"><CornerUpRight size={17}/></span>
        <div className="track-nav-copy"><strong>{stage.headline}</strong><small>Arriving in {stage.eta}</small></div>
        <span className="track-eta-tag">{stage.tag}</span>
      </div>
    </div>
    <div className="track-map">
      <iframe
        className="track-map-frame"
        title="Delivery map"
        src="https://maps.google.com/maps?ll=41.8810,-87.6320&t=m&z=16&ie=UTF8&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="track-nav-layer" aria-hidden="true">
        <svg className="track-nav-svg" viewBox="0 0 360 360" preserveAspectRatio="xMidYMid meet">
          <path d="M72 282 L72 194 Q72 184 82 184 L208 184 Q218 184 218 174 L218 106 Q218 96 228 96 L296 96" fill="none" stroke="rgba(33,29,26,.22)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"/>
          <path className="track-route-line" d="M72 282 L72 194 Q72 184 82 184 L208 184 Q218 184 218 174 L218 106 Q218 96 228 96 L296 96" fill="none" stroke="#a77d33" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/>
          <g transform="translate(72,282)">
            <ellipse cx="0" cy="1" rx="6" ry="2.5" fill="rgba(33,29,26,.28)"/>
            <path d="M0 0 C-7.5 -10 -12 -15 -12 -22 A12 12 0 1 1 12 -22 C12 -15 7.5 -10 0 0 Z" fill="#ea4335" stroke="#fff" strokeWidth="2"/>
            <circle cx="0" cy="-22" r="4.5" fill="#9c1b13"/>
          </g>
          <g transform="translate(296,96)">
            <circle className="track-dest-pulse" cx="0" cy="0" r="14" fill="rgba(26,115,232,.28)"/>
            <ellipse cx="0" cy="1" rx="6" ry="2.5" fill="rgba(33,29,26,.28)"/>
            <path d="M0 0 C-7.5 -10 -12 -15 -12 -22 A12 12 0 1 1 12 -22 C12 -15 7.5 -10 0 0 Z" fill="#1a73e8" stroke="#fff" strokeWidth="2.5"/>
            <circle cx="0" cy="-22" r="4.5" fill="#fff"/>
          </g>
        </svg>
        <div className="track-caret-stage">
          <span className="track-pin-tag start">DTM Cafe</span>
          <span className="track-pin-tag end">Home</span>
          <div className="track-caret" style={{offsetDistance:stage.caretDist}}>
            <Navigation size={15}/>
          </div>
        </div>
      </div>
    </div>
    <div className="track-card">
      <span className="track-handle" aria-hidden="true"/>
      <div className="split track-card-head">
        <div className="track-head-copy">
          <strong className="track-order-id">{stage.headline}</strong>
          <small className="track-order-sub">{orderId} · {itemCount} {itemCount===1?'item':'items'} · Express</small>
        </div>
        <span className="track-badge">{stage.eta}</span>
      </div>
      <div className="track-stepper" role="tablist" aria-label="Delivery status">
        {deliveryStages.map((item,i)=><button key={item.label} type="button" className={i<=stageIndex?(i===stageIndex?'done current':'done'):''} onClick={()=>setStageIndex(i)}>
          <span className="track-step-bar"><i/></span>
          <span className="track-step-label">{item.label}</span>
        </button>)}
      </div>
      {contactNote&&<div className="track-toast" role="status">{contactNote}</div>}
      <div className="track-courier">
        <div className="track-courier-info">
          <span className="track-courier-avatar">MR</span>
          <div className="track-courier-copy">
            <strong>Marcus Reid <span className="track-rating">★ 4.9</span></strong>
            <small>{stage.note}</small>
          </div>
        </div>
        <div className="track-actions">
          <button type="button" aria-label="Message courier" onClick={()=>setContactNote('Chat opened with Marcus Reid: "On my way to your door!"')}><MessageCircle size={17}/></button>
          <button type="button" className="call" aria-label="Call courier" onClick={()=>setContactNote('Calling Marcus Reid (+1 312-555-0194)…')}><Phone size={17}/></button>
        </div>
      </div>
    </div>
  </section>
}

export function Shop({view='catalog'}){
  const [category,setCategory]=useState('All')
  const {id}=useParams()
  const {data,update}=useDemo()
  const product=products.find(item=>item.id===id)
  const count=Object.values(data.cart).reduce((sum,n)=>sum+n,0)
  const total=products.reduce((sum,item)=>sum+item.price*(data.cart[item.id]||0),0)
  const change=(key,amount)=>update(d=>({cart:{...d.cart,[key]:Math.max(0,(d.cart[key]||0)+amount)}}))
  if(view==='detail'){
    if(!product)return <Navigate to="/shop" replace/>
    return <Page back="/shop" title={product.name} subtitle={product.type}><ProductPhoto item={product} className="product-detail-art"/><h2>{money(product.price)}</h2><p>{product.description}</p><Button asChild className="wide"><Link to="/shop/cart" onClick={()=>change(product.id,1)}>Add to cart</Link></Button></Page>
  }
  if(view==='cart')return <Page back="/shop" title="Your cart">{!count?<Card><ShoppingBag/><h2>Your cart is empty</h2><Button asChild><Link to="/shop">Browse products</Link></Button></Card>:<><div className="rows">{products.filter(item=>data.cart[item.id]).map(item=><Row key={item.id} icon={()=> <ProductPhoto item={item} className="cart-photo"/>} title={item.name} subtitle={money(item.price)}><div className="quantity"><button aria-label={'Remove one '+item.name} onClick={()=>change(item.id,-1)}>−</button>{data.cart[item.id]}<button aria-label={'Add one '+item.name} onClick={()=>change(item.id,1)}>+</button></div></Row>)}</div><Card className="split"><strong>Total</strong><strong>{money(total)}</strong></Card><Button asChild className="wide"><Link to="/flow/checkout/1">Continue to delivery</Link></Button></>}</Page>
  if(view==='track')return <TrackDelivery order={data.orders[0]}/>
  if(view==='orders')return <Page back="/shop" title="Order history"><Button asChild className="wide"><Link to="/shop/track"><Navigation size={16}/> Track live delivery</Link></Button>{data.orders.length?data.orders.map(order=><Card key={order.id} className="order-card"><div className="split order-card-head"><h2>{order.id}</h2><strong>{money(order.total)}</strong></div><div className="order-items">{order.items.map(item=>{const matched=products.find(p=>p.id===item.id||p.name===item.name);return <div key={item.id||item.name} className="order-item">{matched&&<ProductPhoto item={matched} className="order-item-photo"/>}<div className="order-item-copy"><strong>{item.name}</strong><small>Qty: {item.quantity}</small></div></div>})}</div></Card>):<Card><h2>No orders yet</h2><p>Your demo orders will appear here.</p></Card>}</Page>
  return <Page title="DTM Shop" subtitle="Specialty coffee and everyday essentials."><div className="split shop-actions"><Button asChild variant="outline"><Link to="/shop/cart"><ShoppingBag size={17}/> Cart ({count})</Link></Button><div className="shop-links"><Link to="/shop/track">Track order</Link><Link to="/shop/orders">Orders</Link></div></div><div className="shop-filters" aria-label="Product categories">{categories.map(label=><button key={label} aria-pressed={category===label} onClick={()=>setCategory(label)}>{label}</button>)}</div><div className="product-grid">{products.filter(item=>category==='All'||item.category===category).map(item=><Link className="card product" to={'/shop/'+item.id} key={item.id}><ProductPhoto item={item}/><strong>{item.name}</strong><small>{item.type}</small><b>{money(item.price)}</b></Link>)}</div></Page>
}
