import React,{useRef} from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import {X} from 'lucide-react'

export function Sheet({open,onOpenChange,title,children}) {
  const touchStart=useRef(null)
  return <Dialog.Root open={open} onOpenChange={onOpenChange}>
    <Dialog.Portal container={document.getElementById("sheet-root")}>
      <Dialog.Overlay className="sheet-overlay"/>
      <Dialog.Content className="sheet" aria-describedby={undefined}>
        <div className="sheet-grip" aria-hidden="true" onTouchStart={event=>{touchStart.current=event.touches[0].clientY}} onTouchEnd={event=>{if(touchStart.current!==null&&event.changedTouches[0].clientY-touchStart.current>45)onOpenChange(false);touchStart.current=null}}><div className="sheet-handle"/></div>
        <header className="split"><Dialog.Title>{title}</Dialog.Title><Dialog.Close className="icon-button" aria-label="Close"><X size={20}/></Dialog.Close></header>
        {children}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>
}


