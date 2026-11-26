import React,{useState} from 'react'
import {Link,Navigate,useParams} from 'react-router-dom'
import {ShoppingBag} from 'lucide-react'
import {Page,Row} from '@/components/page'
import {Button} from '@/components/ui/button'
import {Card} from '@/components/ui/card'
import {products,money} from '@/lib/catalog'
import {useDemo} from '@/lib/demo'

const categories=['All','Coffee','Wellness','Accessories']
function ProductPhoto({item,className=''}) {
  return <span className={'product-art '+className}><img src={'/images/shop/'+item.id+'.jpg'} alt="" loading={className==='product-detail-art'?'eager':'lazy'}/></span>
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
  if(view==='orders')return <Page back="/shop" title="Order history">{data.orders.length?data.orders.map(order=><Card key={order.id}><h2>{order.id}</h2><p>{order.items.map(item=>item.name+' × '+item.quantity).join(', ')}</p><strong>{money(order.total)}</strong></Card>):<Card><h2>No orders yet</h2><p>Your demo orders will appear here.</p></Card>}</Page>
  return <Page title="DTM Shop" subtitle="Specialty coffee and everyday essentials."><div className="split shop-actions"><Button asChild variant="outline"><Link to="/shop/cart"><ShoppingBag size={17}/> Cart ({count})</Link></Button><Link to="/shop/orders">Order history</Link></div><div className="shop-filters" aria-label="Product categories">{categories.map(label=><button key={label} aria-pressed={category===label} onClick={()=>setCategory(label)}>{label}</button>)}</div><div className="product-grid">{products.filter(item=>category==='All'||item.category===category).map(item=><Link className="card product" to={'/shop/'+item.id} key={item.id}><ProductPhoto item={item}/><strong>{item.name}</strong><small>{item.type}</small><b>{money(item.price)}</b></Link>)}</div></Page>
}
