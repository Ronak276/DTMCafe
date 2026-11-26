import React,{useState} from 'react'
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

function TrackDelivery({order}){
  const [contactNote,setContactNote]=useState('')
  const orderId=order?.id||'#DTM-9842'
  const itemCount=order?.items?order.items.reduce((sum,item)=>sum+item.quantity,0):2
  return <section className="page track-screen">
    <div className="track-map" aria-hidden="true">
      <svg className="track-map-svg" viewBox="0 0 400 620" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="620" fill="#f3ede2"/>
        <g fill="#e8dfd0">
          <rect x="16" y="18" width="96" height="78" rx="14"/>
          <rect x="134" y="14" width="114" height="82" rx="14"/>
          <rect x="270" y="18" width="114" height="78" rx="14"/>
          <rect x="16" y="118" width="96" height="94" rx="14"/>
          <rect x="134" y="116" width="114" height="92" rx="14"/>
          <rect x="270" y="116" width="114" height="96" rx="14"/>
          <rect x="16" y="232" width="96" height="106" rx="14"/>
          <rect x="134" y="228" width="114" height="108" rx="14"/>
          <rect x="270" y="232" width="114" height="104" rx="14"/>
          <rect x="16" y="360" width="96" height="110" rx="14"/>
          <rect x="134" y="356" width="114" height="114" rx="14"/>
          <rect x="270" y="360" width="114" height="110" rx="14"/>
        </g>
        <rect x="270" y="116" width="114" height="96" rx="14" fill="#e5ebd9"/>
        <g stroke="#fff" strokeWidth="14" strokeLinecap="round">
          <line x1="0" y1="106" x2="400" y2="106"/>
          <line x1="0" y1="220" x2="400" y2="220"/>
          <line x1="0" y1="346" x2="400" y2="346"/>
          <line x1="123" y1="0" x2="123" y2="620"/>
          <line x1="259" y1="0" x2="259" y2="620"/>
        </g>
        <path d="M123 346 L123 220 L259 220 L259 106 L316 106" fill="none" stroke="rgba(167,125,51,.26)" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"/>
        <path className="track-route-line" d="M123 346 L123 220 L259 220 L259 106 L316 106" fill="none" stroke="#a77d33" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
        <g transform="translate(316,106)">
          <circle className="track-dest-pulse" r="18" fill="rgba(167,125,51,.28)"/>
          <circle r="13" fill="#a77d33" stroke="#fff" strokeWidth="3"/>
          <circle r="4" fill="#fff"/>
        </g>
        <g>
          <animateMotion dur="7s" repeatCount="indefinite" rotate="auto" path="M123 346 L123 220 L259 220 L259 106 L316 106"/>
          <circle r="15" fill="#211d1a" stroke="#e5bd75" strokeWidth="2.5"/>
          <path d="M-5 -4 L7 0 L-5 4 L-2 0 Z" fill="#e5bd75"/>
        </g>
      </svg>
    </div>
    <div className="track-top-bar">
      <Link to="/shop" className="track-back" aria-label="Back to shop"><ArrowLeft size={18}/></Link>
      <div className="track-nav-pill">
        <span className="track-nav-icon"><CornerUpRight size={17}/></span>
        <div><strong>120 ft</strong><small>Elm St. · 4 min away</small></div>
      </div>
    </div>
    <div className="track-card">
      <span className="track-handle" aria-hidden="true"/>
      <div className="split track-card-head">
        <strong className="track-order-id">{orderId}</strong>
        <span className="track-badge">In delivery</span>
      </div>
      <div className="track-meta">
        <div><small>Delivery</small><strong>Express</strong></div>
        <div className="center"><small>Items</small><strong>{itemCount} {itemCount===1?'item':'items'}</strong></div>
        <div className="right"><small>To</small><strong>Jordan D.</strong></div>
      </div>
      <div className="track-progress" aria-label="Delivery progress 68%">
        <span className="track-progress-fill"><i/></span>
      </div>
      {contactNote&&<div className="track-toast" role="status">{contactNote}</div>}
      <div className="track-courier">
        <div className="track-courier-info">
          <span className="track-courier-avatar">MR</span>
          <div><strong>Marcus Reid</strong><small>DTM Courier · Arriving soon</small></div>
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
  if(view==='orders')return <Page back="/shop" title="Order history"><Button asChild className="wide"><Link to="/shop/track"><Navigation size={16}/> Track live delivery</Link></Button>{data.orders.length?data.orders.map(order=><Card key={order.id}><h2>{order.id}</h2><p>{order.items.map(item=>item.name+' × '+item.quantity).join(', ')}</p><strong>{money(order.total)}</strong></Card>):<Card><h2>No orders yet</h2><p>Your demo orders will appear here.</p></Card>}</Page>
  return <Page title="DTM Shop" subtitle="Specialty coffee and everyday essentials."><div className="split shop-actions"><Button asChild variant="outline"><Link to="/shop/cart"><ShoppingBag size={17}/> Cart ({count})</Link></Button><div className="shop-links"><Link to="/shop/track">Track order</Link><Link to="/shop/orders">Orders</Link></div></div><div className="shop-filters" aria-label="Product categories">{categories.map(label=><button key={label} aria-pressed={category===label} onClick={()=>setCategory(label)}>{label}</button>)}</div><div className="product-grid">{products.filter(item=>category==='All'||item.category===category).map(item=><Link className="card product" to={'/shop/'+item.id} key={item.id}><ProductPhoto item={item}/><strong>{item.name}</strong><small>{item.type}</small><b>{money(item.price)}</b></Link>)}</div></Page>
}
