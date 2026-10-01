"use client";
import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
const Ctx = React.createContext<{open:boolean; setOpen:(v:boolean)=>void}>({open:false,setOpen:()=>{}});
export function Dialog({children}:{children:React.ReactNode}) { const [open,setOpen]=React.useState(false); return <Ctx.Provider value={{open,setOpen}}>{children}</Ctx.Provider>; }
export function DialogTrigger({asChild,children}:{asChild?:boolean;children:React.ReactNode}) { const {setOpen}=React.useContext(Ctx); if(asChild) return React.cloneElement(React.Children.only(children) as React.ReactElement<{onClick?:()=>void}>,{onClick:()=>setOpen(true)}); return <button onClick={()=>setOpen(true)}>{children}</button>; }
export function DialogContent({children,className}:{children:React.ReactNode;className?:string}) { const {open,setOpen}=React.useContext(Ctx); if(!open)return null; return <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" onClick={()=>setOpen(false)}><div className={cn("relative w-full rounded-2xl p-6 shadow-2xl",className)} onClick={e=>e.stopPropagation()}><button aria-label="Close dialog" className="absolute right-4 top-4" onClick={()=>setOpen(false)}><X size={18}/></button>{children}</div></div>; }
export function DialogHeader({children}:{children:React.ReactNode}){return <div>{children}</div>}
export function DialogTitle({children,className}:{children:React.ReactNode;className?:string}){return <h2 className={className}>{children}</h2>}
export function DialogDescription({children,className}:{children:React.ReactNode;className?:string}){return <p className={className}>{children}</p>}
