import {products,services,money} from '@/lib/catalog'

const choice=(key,title,options)=>({type:'choice',key,title,options})
const field=(key,label,type='text')=>({key,label,type})
const form=(title,fields)=>({type:'form',title,fields})
const review=(title,summary)=>({type:'review',title,summary})
const done=(title,text,to,label)=>({type:'done',title,text,to,label})
const payment=title=>({type:'payment',key:'payment',title})
const service=choice('service','Which service do you need?',services.map(item=>[item.id,item.name]))
const contact=form('Your contact details',[field('name','Full name'),field('email','Email address','email')])
const serviceName=id=>services.find(item=>item.id===id)?.name||'Consultation'
const orderItems=cart=>products.filter(item=>cart[item.id]>0).map(item=>({...item,quantity:cart[item.id]}))
const orderTotal=cart=>orderItems(cart).reduce((sum,item)=>sum+item.price*item.quantity,0)
const bookingSummary=d=>[['Service',serviceName(d.service)],['Date',d.date],['Time',d.time],['Contact',d.email]]
const newId=prefix=>prefix+'-'+Date.now().toString(36).toUpperCase()
export const flows={
  recommend:{name:'Find my service',back:'/home',steps:[
    choice('goal','What do you want to do?',[['strategy','Launch a business'],['digital','Grow my business'],['media','Produce content'],['security','Protect my business'],['product','Develop a product'],['automation','Automate my workflows'],['entertainment','Plan an event']]),
    choice('stage','Where are you today?',[['idea','I have an idea'],['early','I’m getting started'],['open','I run an established business']]),
    choice('challenge','What’s your biggest challenge?',[['plan','Finding a clear plan'],['resources','Finding the right people'],['time','Finishing on time']]),
    choice('timeline','When would you like to start?',[['soon','Within a month'],['quarter','This quarter'],['exploring','I’m exploring']]),
    {type:'recommendation',title:'Your recommended service'}
  ]},
  booking:{name:'Consultation',back:'/services',steps:[
    service,form('Pick a date',[field('date','Preferred date','date')]),
    {type:'times',key:'time',title:'Choose a time'},contact,review('Review your booking',bookingSummary),
    done('Consultation booked','Your appointment appears under Account.','/account','View appointment')
  ],commit:(d,state)=>({bookings:[{...d,id:newId('BOOK')},...state.bookings],leads:[{id:newId('LEAD'),name:d.name,email:d.email,service:d.service,status:'Consultation booked'},...state.leads]})},
  reschedule:{name:'Reschedule consultation',back:'/account',steps:[
    form('Pick a new date',[field('date','Preferred date','date')]),
    {type:'times',key:'time',title:'Choose a new time'},
    review('Review new appointment',bookingSummary),
    done('Appointment rescheduled','Your updated appointment appears under Account.','/account','View appointment')
  ],commit:(d,state)=>({bookings:state.bookings.map(item=>item.id===d.id?{...item,date:d.date,time:d.time}:item)})},
  callback:{name:'Callback',back:'/flow/booking/3',steps:[
    choice('time','When should we call?',[['Morning','Morning'],['Afternoon','Afternoon'],['Evening','Evening']]),
    form('Your callback details',[field('name','Full name'),field('phone','Phone number','tel')]),
    done('Callback requested','Your preferred time was added to the demo lead inbox.','/home','Back to home')
  ],commit:(d,state)=>({leads:[{...d,id:newId('LEAD'),status:'Callback requested'},...state.leads]})},
  quote:{name:'Request a quote',back:'/services',steps:[
    service,{type:'brief',title:'Tell us about your project'},
    form('Budget and timeline',[field('budget','Estimated budget'),field('timeline','Target start date','date')]),contact,
    review('Review your brief',d=>[['Service',serviceName(d.service)],['Project',d.brief],['Key detail',d.detail],['Budget',d.budget],['Target date',d.timeline],['Contact',d.email]]),
    done('Quote request sent','Your request is ready for the DTM team to review.','/home','Back to home')
  ],commit:(d,state)=>({leads:[{...d,id:newId('LEAD'),status:'New quote request'},...state.leads]})},
  deposit:{name:'Project deposit',back:'/projects/proposal',steps:[
    review('Accept proposal',(_,state)=>[['Project',state.proposal.name],['Deposit due',money(state.proposal.deposit)]]),
    payment('Pay project deposit'),done('Deposit paid','Your demo receipt is ready.','/projects/receipt','View receipt')
  ],commit:(_,state)=>({proposal:{...state.proposal,status:'Deposit paid'}})},
  approval:{name:'Review project work',back:'/projects/website/milestone',steps:[
    {type:'preview',title:'Preview homepage concept'},
    choice('decision','What would you like to do?',[['Approved','Approve this work'],['Revisions requested','Request revisions']]),
    {type:'feedback',title:'Confirm your feedback'},
    done('Feedback submitted','The project status has been updated.','/projects/website','Back to project')
  ],commit:(d,state)=>({project:{...state.project,status:d.decision,feedback:d.feedback}})},
  checkout:{name:'Checkout',back:'/shop/cart',steps:[
    form('Delivery details',[field('name','Full name'),field('address','Street address'),field('city','City'),field('zip','ZIP code')]),
    review('Review your order',(d,state)=>[...orderItems(state.cart).map(item=>[item.name+' × '+item.quantity,money(item.price*item.quantity)]),['Deliver to',[d.address,d.city,d.zip].join(', ')],['Total',money(orderTotal(state.cart))]]),
    payment('Pay for your order'),done('Order placed','Your demo order is in your order history.','/shop/orders','View order history')
  ],commit:(_,state)=>({orders:[{id:newId('DTM'),items:orderItems(state.cart).map(({id,name,quantity})=>({id,name,quantity})),total:orderTotal(state.cart)},...state.orders],cart:{}})}
}

