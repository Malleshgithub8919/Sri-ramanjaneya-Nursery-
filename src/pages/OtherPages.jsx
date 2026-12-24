import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Leaf, Sprout, Sun, Droplets, MapPin, Phone, Clock, X } from 'lucide-react'
import { PageIntro, Reveal, ImageBand } from '../components/Shared'
import { gallery, articles, branches } from '../data/content'
import { waLink } from '../components/Layout'
import { OptimizedImage } from '../components/OptimizedImage'
const aboutBanners=['/images/about-banner.png','/images/about-banner-festival.png']
export function About(){
 const [activeBanner,setActiveBanner]=useState(0)
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
  const timer=window.setInterval(()=>setActiveBanner((current)=>(current+1)%aboutBanners.length),2500)
  return ()=>window.clearInterval(timer)
 },[])

 const offerings=[
  {title:'Fruit Plants',text:'A variety of fruit-bearing plants for homes, farms and gardens.'},
  {title:'Ornamental Plants',text:'Beautiful plants to enhance gardens and outdoor spaces.'},
  {title:'Flowering Plants',text:'Colourful flowering varieties to brighten your surroundings.'},
  {title:'Avenue Plants',text:'Plants suitable for roadsides, institutions and landscaping.'},
  {title:'Garden Plants',text:'Greenery for homes, commercial spaces and landscape projects.'}
 ]
 return <>
  <PageIntro image={aboutBanners[activeBanner]} eyebrow="Our roots" title={<>A passion for plants.<br/><em>A love for life.</em></>} description="Quality plants, honest guidance and a commitment to help every space grow greener."/>
  <section className="section-pad">
   <div className="container-site grid md:grid-cols-2 gap-14 items-center">
    <Reveal><div className="image-wrap aspect-4/3 max-h-147.5"><OptimizedImage className="plant-image object-contain!" src="/images/about-nursery.webp" alt="Sri Ramanjaneya Nursery sign and plant fields"/></div></Reveal>
    <Reveal>
     <p className="eyebrow">Growing Nature, Creating Green Futures</p>
     <h2 className="serif text-4xl md:text-5xl text-[#234b35] mt-4 leading-tight">Growing greener spaces, one plant at a time.</h2>
     <p className="text-[#78847a] leading-7 mt-6">Welcome to Sri Ramanjaneya Nursery, your trusted destination for quality plants and greenery in the Kadiyam nursery region of Andhra Pradesh.</p>
     <p className="text-[#78847a] leading-7 mt-4">Located at Kadiyapulanka to Pottilanka Road in Kadiyam, we are passionate about bringing nature closer to every home, garden, landscape and community. Our nursery offers fruit plants, ornamental plants, flowering plants and avenue plants, with a focus on healthy plants and the right choices for every space.</p>
     <a href={waLink('Hello, I would like to know more about Sri Ramanjaneya Nursery.')} className="btn-primary mt-8">Talk to our team <ArrowUpRight size={15}/></a>
    </Reveal>
   </div>
  </section>
  <section className="pb-20">
   <div className="container-site">
    <Reveal>
     <div className="bg-[#f0f2eb] p-8 md:p-12">
      <p className="eyebrow">Our Journey</p>
      <h2 className="serif text-3xl md:text-4xl text-[#234b35] mt-4">Built on a passion for plants</h2>
      <p className="text-[#78847a] leading-7 mt-5 max-w-4xl">With a passion for plants and horticulture, Sri Ramanjaneya Nursery aims to make quality plants accessible to individuals, gardening enthusiasts, landscapers and businesses, with a commitment to nurturing healthy greenery.</p>
     </div>
    </Reveal>
    <div className="mt-16">
     <p className="eyebrow">What We Offer</p>
     <h2 className="serif text-3xl md:text-4xl text-[#234b35] mt-3">A greener choice for every space</h2>
     <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
      {offerings.map((item,i)=><Reveal key={item.title} delay={i*.05}><div className="border border-[#dfe5d9] p-6 h-full"><span className="text-[10px] tracking-[.2em] text-[#8b9a73]">0{i+1}</span><h3 className="serif text-xl text-[#234b35] mt-4">{item.title}</h3><p className="text-sm text-[#78847a] leading-6 mt-3">{item.text}</p></div></Reveal>)}
     </div>
    </div>
   </div>
  </section>
  <section className="bg-[#234b35] py-16 text-white">
   <div className="container-site grid lg:grid-cols-2 gap-12">
    <Reveal><p className="eyebrow text-[#c8d6bd]!">Our Branches</p><h2 className="serif text-3xl md:text-4xl mt-3">We proudly serve across our branches</h2><div className="grid grid-cols-2 gap-3 mt-8">{branches.map(branch=><div key={branch.name} className="border border-white/20 px-5 py-4"><h3 className="font-semibold">{branch.name}</h3><p className="text-xs text-white/75 mt-2">Branch location. Contact us to confirm the exact address before visiting.</p></div>)}</div></Reveal>
    <Reveal><p className="eyebrow text-[#c8d6bd]!">Our Mission</p><h2 className="serif text-2xl mt-3">Greener surroundings for every community</h2><p className="text-white/75 leading-7 mt-4">Our mission is to encourage greener surroundings by providing quality plants, reliable customer service and a wonderful plant-buying experience.</p><p className="eyebrow text-[#c8d6bd]! mt-8">Our Vision</p><h2 className="serif text-2xl mt-3">A trusted nursery brand in the region</h2><p className="text-white/75 leading-7 mt-4">To become one of the most trusted and recognised nursery brands in the Kadiyam region and beyond.</p></Reveal>
   </div>
  </section>
  <section className="py-16">
   <div className="container-site text-center">
    <p className="eyebrow">Grow With Us!</p>
    <h2 className="serif text-3xl md:text-5xl text-[#234b35] mt-4">Creating beautiful green spaces together.</h2>
    <p className="text-[#78847a] leading-7 mt-5 max-w-3xl mx-auto">Whether you are creating a beautiful home garden, developing a landscape or looking for fruit plants, Sri Ramanjaneya Nursery is here to help you grow.</p>
    <p className="serif text-xl text-[#234b35] mt-6">Sri Ramanjaneya Nursery – Growing Nature, Growing Happiness.</p>
    <a href={waLink('Hello, I would like to know more about your plants and nursery.')} className="btn-primary mt-7">Contact our nursery <ArrowUpRight size={15}/></a>
   </div>
  </section>
 </>
}
export function Gardening(){
 const tips=[
  {icon:Sun,title:'Know your sunlight',desc:'Observe how sunlight moves through your space before choosing a plant. Bright, indirect light suits many popular indoor varieties.',image:'/images/gardening/gardening-01.png'},
  {icon:Droplets,title:'Water with intention',desc:'Check the soil before watering. Many plants prefer the top layer to dry slightly rather than staying constantly wet.',image:'/images/gardening/gardening-02.png'},
  {icon:Sprout,title:'Give roots room',desc:'Choose a pot with drainage holes and refresh the potting mix when roots outgrow their home.',image:'/images/gardening/gardening-03.png'},
  {icon:Leaf,title:'Make care a habit',desc:'Remove dry leaves, wipe dusty foliage and check regularly for pests to keep plants looking their best.',image:'/images/gardening/gardening-04.png'}
 ]
 return <>
  <PageIntro image="/images/gardening/gardening-01.png" eyebrow="Grow with confidence" title={<>Good things grow<br/>with <em>care.</em></>} description="A few simple habits can make gardening more joyful. Start with these practical tips for a healthier, happier garden."/>
  <section className="section-pad"><div className="container-site"><div className="grid sm:grid-cols-2 gap-5">{tips.map((t,i)=><Reveal key={t.title} delay={i*.06}>
   <div className="bg-[#f0f2eb] h-full overflow-hidden rounded-sm">
    <div className="image-wrap aspect-16/10"><OptimizedImage src={t.image.replace(/\.png$/i,'.webp')} alt="" aria-hidden="true" className="plant-image"/></div>
    <div className="p-8 md:p-10">
     <span className="w-12 h-12 rounded-full bg-white text-[#67816a] grid place-items-center"><t.icon size={22}/></span>
     <h2 className="serif text-2xl text-[#234b35] mt-6">{t.title}</h2>
     <p className="text-sm text-[#78847a] leading-7 mt-3">{t.desc}</p>
    </div>
   </div>
  </Reveal>)}</div></div></section>
  <ImageBand/>
  <section className="py-16"><div className="container-site text-center"><p className="eyebrow">Need a little help?</p><h2 className="serif text-3xl md:text-4xl text-[#234b35] mt-3">Let’s talk about your garden.</h2><a href={waLink('Hello, I would like some gardening advice.')} className="btn-primary mt-7">Ask us on WhatsApp <ArrowUpRight size={15}/></a></div></section>
 </>
}
export function Gallery(){const [selected,setSelected]=useState(null);const triggerRef=useRef(null);const closeRef=useRef(null);useEffect(()=>{if(!selected){triggerRef.current?.focus();return}closeRef.current?.focus();const closeOnEscape=(event)=>{if(event.key==='Escape')setSelected(null)};window.addEventListener('keydown',closeOnEscape);return()=>window.removeEventListener('keydown',closeOnEscape)},[selected]);return <><PageIntro image="/images/gallery-banner.png" eyebrow="A visual diary" title={<>A world in<br/><em>full bloom.</em></>} description="A little inspiration for your next green corner. Browse these garden and plant moments."/><section className="section-pad"><div className="container-site"><div className="columns-2 md:columns-3 gap-4 space-y-4">{gallery.map((src,i)=><Reveal key={src} delay={(i%3)*.05}><button type="button" aria-label={`View nursery and garden photo ${i+1}`} onClick={(event)=>{triggerRef.current=event.currentTarget;setSelected(src)}} className="image-wrap w-full block break-inside-avoid rounded-sm"><OptimizedImage src={src} alt={`Nursery and garden photograph ${i+1}`} className="plant-image h-auto min-h-47.5"/></button></Reveal>)}</div></div></section>{selected&&<div className="fixed inset-0 z-80 bg-[#10251b]/95 p-5 grid place-items-center" role="dialog" aria-modal="true" aria-label="Gallery image" onClick={(event)=>{if(event.target===event.currentTarget)setSelected(null)}}><button ref={closeRef} type="button" aria-label="Close image" className="absolute top-6 right-6 text-white" onClick={()=>setSelected(null)}><X size={28}/></button><OptimizedImage src={selected} alt="Selected nursery and garden photograph" loading="eager" className="max-w-full max-h-[85vh] object-contain"/></div>}</>}
export function Blog(){
 return <>
  <PageIntro image="/images/blog/blog-04.png" eyebrow="The garden journal" title={<>A little knowledge.<br/><em>A lot of growth.</em></>} description="Ideas, tips and simple inspiration to help you make more room for nature."/>
  <section className="section-pad">
   <div className="container-site grid md:grid-cols-3 gap-8">
    {articles.map((article,index)=><Reveal key={article.slug} delay={index*.06}>
     <article>
      <Link to={`/blog/${article.slug}`} className="group block">
       <div className="image-wrap aspect-5/4"><OptimizedImage className="plant-image" src={article.image} alt=""/></div>
       <p className="eyebrow mt-5">{article.category}</p>
       <h2 className="serif text-2xl text-[#234b35] leading-snug mt-2 group-hover:text-[#8b774e]">{article.title}</h2>
       <p className="text-sm text-[#78847a] leading-6 mt-3">{article.excerpt}</p>
       <span className="inline-flex items-center gap-2 text-xs font-bold mt-5">Read article <ArrowRight size={14}/></span>
      </Link>
     </article>
    </Reveal>)}
   </div>
  </section>
 </>
}

export function BlogPost(){
 const {slug}=useParams()
 const article=articles.find((item)=>item.slug===slug)
 if(!article)return <NotFound/>
 return <article>
  <PageIntro image={article.image} eyebrow={article.category} title={article.title} description={article.excerpt}/>
  <div className="container-site max-w-3xl py-14 md:py-20">
   <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-[#234b35]"><ArrowRight className="rotate-180" size={15}/>All gardening articles</Link>
   <p className="text-[#53674f] leading-7 mt-8">{article.introduction}</p>
   {article.sections.map((section)=><section key={section.heading} className="mt-10">
    <h2 className="serif text-3xl text-[#234b35]">{section.heading}</h2>
    <p className="text-[#78847a] leading-7 mt-4">{section.body}</p>
   </section>)}
   <div className="bg-[#f0f2eb] p-7 md:p-9 mt-12">
    <h2 className="serif text-2xl text-[#234b35]">Choose plants for your space</h2>
    <p className="text-sm text-[#78847a] leading-6 mt-3">Explore the plant collection or ask Sri Ramanjaneya Nursery for guidance on current availability and care.</p>
    <div className="flex flex-wrap gap-3 mt-6"><Link to="/plants" className="btn-primary">Browse plants</Link><Link to="/contact" className="btn-outline">Contact the nursery</Link></div>
   </div>
  </div>
 </article>
}

export function Contact(){
 const [form,setForm]=useState({name:'',phone:'',message:''})
 const [error,setError]=useState('')
 function submit(event){
  event.preventDefault()
  if(!form.name.trim()||!form.phone.trim()||!form.message.trim()){
   setError('Please complete all fields.')
   return
  }
  const message=`Hello Sri Ramanjaneya Nursery!\nName: ${form.name}\nPhone: ${form.phone}\nEnquiry: ${form.message}`
  window.open(`https://wa.me/919885223243?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer')
 }
 return <>
  <PageIntro eyebrow="We would love to hear from you" title={<>Let’s grow<br/><em>something good.</em></>} description="Ask about plant availability, pricing or choosing the right plants for your home, garden or project."/>
  <section className="section-pad">
   <div className="container-site grid lg:grid-cols-5 gap-12">
    <div className="lg:col-span-2">
     <p className="eyebrow">Get in touch</p><h2 className="serif text-4xl text-[#234b35] mt-3">Come say hello.</h2>
     <p className="text-sm text-[#78847a] leading-7 mt-5">We are happy to help you find the right plants for your home, garden or landscaping project.</p>
     <div className="grid gap-6 mt-9">
      <div className="flex gap-4"><MapPin className="text-[#78906d] shrink-0"/><div><b className="text-sm">Address</b><address className="not-italic text-sm text-[#78847a] mt-1">Kadiyapulanka to Pottilanka Road,<br/>Kadiyam, Andhra Pradesh, India</address></div></div>
      <div className="flex gap-4"><Phone className="text-[#78906d] shrink-0"/><div><b className="text-sm">Phone / WhatsApp</b><a href="tel:+919885223243" className="text-sm text-[#78847a] mt-1 block">98852 23243 · WhatsApp</a><a href="tel:+919966488419" className="text-sm text-[#78847a] mt-1 block">99664 88419</a><a href="tel:+919985756367" className="text-sm text-[#78847a] mt-1 block">99857 56367</a></div></div>
      <div className="flex gap-4"><Clock className="text-[#78906d] shrink-0"/><div><b className="text-sm">Contact person</b><p className="text-sm text-[#78847a] mt-1">Karri Venkateswara Rao</p></div></div>
     </div>
    </div>
    <div className="lg:col-span-3 bg-[#f0f2eb] p-7 md:p-10">
     <h2 className="serif text-3xl text-[#234b35]">Send an enquiry</h2>
     <p className="text-xs text-[#78847a] mt-2 mb-7">Your message will open in WhatsApp for you to send.</p>
     <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
      <label className="text-xs font-bold text-[#53674f]">Your name<input required autoComplete="name" className="field block mt-2" value={form.name} onChange={event=>setForm({...form,name:event.target.value})} placeholder="Enter your name"/></label>
      <label className="text-xs font-bold text-[#53674f]">Phone number<input required type="tel" autoComplete="tel" className="field block mt-2" value={form.phone} onChange={event=>setForm({...form,phone:event.target.value})} placeholder="Your mobile number"/></label>
      <label className="sm:col-span-2 text-xs font-bold text-[#53674f]">How can we help?<textarea required className="field block mt-2 min-h-32 resize-y" value={form.message} onChange={event=>setForm({...form,message:event.target.value})} placeholder="Tell us what plants or gardening help you are looking for..."/></label>
      <div className="sm:col-span-2">{error&&<p role="alert" className="text-red-700 text-xs mb-3">{error}</p>}<button className="btn-primary" type="submit">Send via WhatsApp <ArrowUpRight size={15}/></button></div>
     </form>
    </div>
   </div>
  </section>
  <section className="pb-20">
   <div className="container-site">
    <div className="text-center mb-8"><p className="eyebrow mb-3">Our locations</p><h2 className="serif text-3xl md:text-4xl text-[#234b35] border-b-2 border-[#b08a5b] inline-block pb-2">Visit one of our branches</h2></div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
     {branches.map((branch)=><section key={branch.name} className="rounded-sm border border-[#d8dfd2] bg-[#eef2e7] p-6 min-h-40">
      <h3 className="serif text-2xl text-[#234b35]">{branch.name}</h3>
      <p className="text-xs text-[#78847a] mt-3">Branch address and hours have not been provided. Please call to confirm before visiting.</p>
      <a href="tel:+919885223243" className="inline-flex text-xs font-bold text-[#234b35] mt-4">Call to confirm</a>
     </section>)}
    </div>
    <div className="bg-[#e9eddf] p-3"><iframe title="Google Maps search for Kadiyapulanka to Pottilanka Road, Kadiyam" src="https://www.google.com/maps?q=Kadiyapulanka%20to%20Pottilanka%20Road%2C%20Kadiyam%2C%20Andhra%20Pradesh&output=embed" width="100%" height="360" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div>
    <p className="text-xs text-[#879184] mt-3">Map search for Kadiyapulanka to Pottilanka Road, Kadiyam. Branch addresses are not listed.</p>
   </div>
  </section>
 </>
}

export function NotFound(){
 return <section className="container-site py-24 md:py-32 text-center">
  <p className="eyebrow">404 · Page not found</p>
  <h1 className="serif text-4xl md:text-5xl text-[#234b35] mt-4">This page is not available.</h1>
  <p className="text-[#78847a] mt-5">The link may be incorrect or the page may have moved.</p>
  <Link to="/" className="btn-primary mt-8">Return to home</Link>
 </section>
}
