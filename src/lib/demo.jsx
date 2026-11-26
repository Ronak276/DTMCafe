import React,{createContext,useContext,useState} from 'react'
import {sampleProject,sampleProposal} from './catalog'

const DemoContext=createContext(null)
const initial={role:'customer',leads:[],bookings:[],cart:{},orders:[],project:sampleProject,proposal:sampleProposal}
export function DemoProvider({children}) {
  const [data,setData]=useState(()=>{
    try {return {...initial,...JSON.parse(localStorage.getItem('dtm-demo'))}}
    catch {return initial}
  })
  function update(change) {
    setData(previous=>{
      const next={...previous,...(typeof change==='function'?change(previous):change)}
      try {localStorage.setItem('dtm-demo',JSON.stringify(next))} catch {}
      return next
    })
  }
  return <DemoContext.Provider value={{data,update}}>{children}</DemoContext.Provider>
}
export const useDemo=()=>useContext(DemoContext)

