import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X, MapPin, Phone } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [['Home','/'],['About Us','/about'],['Plants','/plants'],['Gardening','/gardening'],['Gallery','/gallery'],['Blog','/blog'],['Contact Us','/contact']]
export function Header(){
 const [open,setOpen]=useState(false)
 return <header className="sticky top-0 z-50 bg-[#faf9f5]/95 backdrop-blur-xl border-b border-[#e8e9e1]">
  <div className="container-site header-height flex items-center justify-between">
   <Link to="/" className="flex items-center gap-3" onClick={()=>setOpen(false)}><img src="/images/nursery-logo.webp" alt="" aria-hidden="true" width="56" height="56" className="w-12 h-12 md:w-14 md:h-14 rounded-full object-contain"/><span className="leading-tight"><b className="serif text-[17px] text-[#234b35] block">Sri Ramanjaneya</b><small className="text-[9px] tracking-[.24em] text-[#8b9a73] font-bold">NURSERY · KADIYAPULANKA</small></span></Link>
   <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} className={({isActive})=>`nav-link ${isActive?'active':''}`}>{label}</NavLink>)}</nav>
   <button type="button" aria-label={open?'Close navigation menu':'Open navigation menu'} aria-expanded={open} aria-controls={open?'mobile-navigation':undefined} onClick={()=>setOpen(!open)} className="lg:hidden p-2 text-[#234b35]">{open?<X/>:<Menu/>}</button>
  </div>
  <AnimatePresence>{open&&<motion.nav id="mobile-navigation" aria-label="Mobile navigation" initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} className="lg:hidden overflow-hidden bg-[#faf9f5] border-t border-[#e8e9e1]"><div className="container-site py-4 flex flex-col">{links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} onClick={()=>setOpen(false)} className="py-3 border-b border-[#e8e9e1] text-sm font-semibold">{label}</NavLink>)}<a href={waLink('Hello! I would like to enquire about plants.')} className="btn-primary mt-4">Enquire on WhatsApp</a></div></motion.nav>}</AnimatePresence>
 </header>
}
export function waLink(message){return `https://wa.me/919885223243?text=${encodeURIComponent(message)}`}
export function Footer(){
 return <footer className="relative overflow-hidden bg-[#173d2b] text-white pt-16 pb-10">
  <div className="absolute inset-x-0 top-0 h-1 bg-[#b6c79c]"/>
  <div className="container-site">
   <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
    <div className="lg:col-span-5">
     <div className="flex items-center gap-4 mb-6">
      <img src="/images/nursery-logo.webp" alt="" aria-hidden="true" width="64" height="64" loading="lazy" decoding="async" className="w-16 h-16 rounded-full border-2 border-white/15 bg-white p-1 object-contain"/>
      <span><b className="serif text-2xl block leading-tight">Sri Ramanjaneya Nursery</b><small className="inline-block mt-2 text-[9px] tracking-[.22em] text-[#b9c9b2]">KARRI VENKATESWARA RAO</small></span>
     </div>
     <p className="text-sm text-[#cbd5c9] leading-7 max-w-md">Fruit, ornamental, flowering, indoor, outdoor and avenue plants for homes, gardens, farms and landscape projects across Andhra Pradesh.</p>
     <a href={waLink('Hello Sri Ramanjaneya Nursery, I would like to know more about your plants.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-6 rounded-full border border-[#d0dcc7]/30 px-5 py-3 text-xs font-bold hover:bg-white/10 transition">Chat on WhatsApp <Phone size={14}/></a>
    </div>
    <div className="lg:col-span-2">
     <h3 className="serif text-xl mb-5">Explore</h3>
     <div className="grid gap-3">{links.slice(1).map(([label,path])=><Link className="footer-link" key={path} to={path}>{label}</Link>)}</div>
    </div>
    <div className="lg:col-span-2">
     <h3 className="serif text-xl mb-5">Our branches</h3>
     <div className="grid gap-3 text-sm text-[#c6d0c5]"><span>Veeravaram</span><span>Dulla</span><span>Muramunda</span><span>Editha</span></div>
    </div>
    <div className="lg:col-span-3">
     <h3 className="serif text-xl mb-5">Contact us</h3>
     <p className="footer-link flex gap-3 leading-6"><MapPin size={17} className="shrink-0 mt-1"/>Kadiyapulanka to Pottilanka Road, Kadiyam, Andhra Pradesh, India</p>
     <a href="tel:+919885223243" className="footer-link flex items-center gap-3 mt-5"><Phone size={16}/>98852 23243</a>
     <a href="tel:+919966488419" className="footer-link flex items-center gap-3 mt-3"><Phone size={16}/>99664 88419</a>
     <a href="tel:+919985756367" className="footer-link flex items-center gap-3 mt-3"><Phone size={16}/>99857 56367</a>
    </div>
   </div>
  </div>
 </footer>
}
export function WhatsAppFloat(){
 return <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
  <a href="tel:+919885223243" aria-label="Call Sri Ramanjaneya Nursery" title="Call us" className="w-14 h-14 rounded-full bg-[#234b35] text-white shadow-xl grid place-items-center hover:scale-105 transition"><Phone size={26} strokeWidth={2.4}/></a>
  <a href={waLink('Hello Sri Ramanjaneya Nursery, I would like to know more about your plants.')} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" title="Chat on WhatsApp" className="w-14 h-14 rounded-full bg-[#25D366] text-white shadow-xl grid place-items-center hover:scale-105 transition">
   <svg aria-hidden="true" viewBox="0 0 32 32" className="w-9 h-9" fill="currentColor">
    <path d="M16.01 3.02A12.48 12.48 0 0 0 5.29 21.8L3.5 29l7.37-1.78A12.5 12.5 0 1 0 16.01 3.02Zm0 22.48a10 10 0 0 1-5.09-1.39l-.37-.22-4.38 1.05 1.06-4.27-.24-.38A10 10 0 1 1 16.01 25.5Zm5.48-7.49c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a9.06 9.06 0 0 1-1.67-2.08c-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49 0 1.47 1.07 2.89 1.22 3.09.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.43-.07-.12-.27-.2-.57-.34Z"/>
   </svg>
  </a>
 </div>
}
