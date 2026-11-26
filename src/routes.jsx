import React from 'react'
import {Navigate,Route,Routes} from 'react-router-dom'
import {AppLayout} from './layouts/app-layout'
import {Home,Onboarding,Splash} from './pages/home'
import {ServiceDetail,Services} from './pages/services'
import {Projects} from './pages/projects'
import {Shop} from './pages/shop'
import {Account,Staff} from './pages/staff'
import {FlowRoute} from './pages/flow'

export function AppRoutes(){
  return <Routes><Route element={<AppLayout/>}>
    <Route index element={<Navigate to="/splash" replace/>}/>
    <Route path="splash" element={<Splash/>}/>
    <Route path="onboarding/:step" element={<Onboarding/>}/>
    <Route path="home" element={<Home/>}/>
    <Route path="services" element={<Services/>}/>
    <Route path="services/:id" element={<ServiceDetail/>}/>
    <Route path="services/:id/portfolio" element={<ServiceDetail portfolio/>}/>
    <Route path="projects" element={<Projects/>}/>
    <Route path="projects/empty" element={<Projects view="empty"/>}/>
    <Route path="projects/website" element={<Projects view="project"/>}/>
    <Route path="projects/website/milestone" element={<Projects view="milestone"/>}/>
    <Route path="projects/website/deliverables" element={<Projects view="deliverables"/>}/>
    <Route path="projects/proposal" element={<Projects view="proposal"/>}/>
    <Route path="projects/receipt" element={<Projects view="receipt"/>}/>
    <Route path="shop" element={<Shop/>}/>
    <Route path="shop/cart" element={<Shop view="cart"/>}/>
    <Route path="shop/orders" element={<Shop view="orders"/>}/>
    <Route path="shop/track" element={<Shop view="track"/>}/>
    <Route path="shop/:id" element={<Shop view="detail"/>}/>
    <Route path="account" element={<Account/>}/>
    <Route path="staff/account" element={<Account staff/>}/>
    <Route path="staff/leads" element={<Staff/>}/>
    <Route path="staff/leads/:id" element={<Staff view="lead"/>}/>
    <Route path="staff/leads/:id/quote" element={<Staff view="quote"/>}/>
    <Route path="staff/calendar" element={<Staff view="calendar"/>}/>
    <Route path="staff/projects" element={<Staff view="projects"/>}/>
    <Route path="staff/projects/:id" element={<Staff view="project"/>}/>
    <Route path="flow/:flow/:step" element={<FlowRoute/>}/>
    <Route path="*" element={<Navigate to="/home" replace/>}/>
  </Route></Routes>
}
