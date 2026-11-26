import {BriefcaseBusiness, Camera, Globe, Package, ShieldCheck, Workflow, Clapperboard} from 'lucide-react'

export const services = [
  {id:'strategy',name:'Business strategy',description:'Build a plan for your next stage of growth.',icon:BriefcaseBusiness,tone:'sage',detail:'Work with DTM Cafe to prioritize your launch, sharpen your offer, or take a new product from idea to plan.',work:'Brand launch roadmap',offers:['Business consulting','Brand strategy and design','Growth planning']},
  {id:'digital',name:'Web & marketing',description:'Build your site and follow up with more leads.',icon:Globe,tone:'lavender',detail:'Plan a website, storefront, CRM, or marketing workflow around what your customers need.',work:'Website and lead capture',offers:['Website design','E-commerce storefronts','Digital marketing strategy']},
  {id:'media',name:'Photography & media',description:'Capture the moments that tell your story.',icon:Camera,tone:'peach',detail:'Plan a photo shoot, business promotion, podcast, or event video, from production to final edits.',work:'Launch campaign photography',offers:['Event and business photography','Video, podcasts and short films','Editing and post-production']},
  {id:'security',name:'Security & training',description:'Protect your business and train your team.',icon:ShieldCheck,tone:'blue',detail:'Discuss practical security awareness training and ways to protect your business devices and operations.',work:'Team security training',offers:['Security awareness training','Business device protection','Cybersecurity and compliance consulting']},
  {id:'product',name:'Product development',description:'Plan your product or clothing brand from concept to launch.',icon:Package,tone:'peach',detail:'Discuss how to turn an idea into a product, develop a clothing brand, and plan how to introduce it to customers.',work:'Product launch brief',offers:['Product concept development','Clothing brand planning','Product positioning and launch strategy']},
  {id:'automation',name:'CRM & automation',description:'Organize leads, automate follow-ups, and explore AI tools.',icon:Workflow,tone:'sage',detail:'Review how enquiries, marketing campaigns, and customer follow-ups are managed today. DTM Cafe can help identify where CRM, automation, or AI could simplify the work.',work:'Lead follow-up workflow',offers:['CRM and marketing systems','Lead follow-up automation','AI and technology consulting']},
  {id:'entertainment',name:'Entertainment & events',description:'Plan an event, podcast, or digital media experience.',icon:Clapperboard,tone:'lavender',detail:'Discuss an event or creative project with DTM Cafe, from audience and format through production and community engagement.',work:'Event and podcast production plan',offers:['Event planning and hosting','Podcast and film production','Audience and community engagement']}
]
export const products = [
  {id:'coffee',name:'Pam Gant Mushroom Coffee',type:'Energy roast',category:'Coffee',price:27.99,description:'Pam Gant’s signature mushroom coffee in an energy roast.'},
  {id:'pods',name:'Rich Hazelnut Coffee Pods',type:'Medium roast',category:'Coffee',price:27.90,description:'Hazelnut-flavored medium roast in a convenient pod format.'},
  {id:'fuse',name:'Mushroom Fuse Instant Coffee',type:'Medium roast',category:'Coffee',price:31.00,description:'Instant mushroom coffee in a medium roast. Simply mix with hot water.'},
  {id:'matcha',name:'Ceremonial Matcha Powder',type:'Ceremonial matcha',category:'Wellness',price:32.00,description:'Ceremonial matcha powder for whisked tea and homemade lattes.'},
  {id:'energy',name:'Strawberry Shortcake Energy Powder',type:'Strawberry shortcake',category:'Wellness',price:34.99,description:'A strawberry shortcake flavored powder to mix into a drink.'},
  {id:'frother',name:'Rechargeable Coffee Frother',type:'3-speed handheld',category:'Accessories',price:26.99,description:'A rechargeable handheld frother with three speeds and a stand.'},
  {id:'glass',name:'Glass Coffee Mugs',type:'Set of 2 · 16 oz',category:'Accessories',price:21.99,description:'Two clear glass latte cups with acacia wood lids.'},
  {id:'mug',name:'Insulated Travel Mug',type:'12 oz · flip lid',category:'Accessories',price:16.99,description:'A stainless steel travel mug with an insulated body, handle, and flip lid.'},
  {id:'canister',name:'Airtight Coffee Canister',type:'40 oz · bamboo lid',category:'Accessories',price:25.99,description:'An airtight metal canister with a bamboo lid for coffee beans or grounds.'}
]
export const money = value => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value)
export const sampleProject = {id:'website',name:'Studio Bloom website',milestone:'Homepage design',status:'Awaiting approval'}
export const sampleProposal = {id:'media',name:'Brand photography session',amount:750,deposit:250,status:'Ready to review'}


