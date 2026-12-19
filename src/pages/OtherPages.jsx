import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Leaf, Sprout, Sun, Droplets, MapPin, Phone, Mail, Clock, X } from 'lucide-react'
import { PageIntro, Reveal, ImageBand } from '../components/Shared'
import { gallery, articles } from '../data/content'
import { waLink } from '../components/Layout'
import SEO from '../components/SEO'
export function About(){
 const offerings=[
  {title:'Fruit Plants',text:'A variety of fruit-bearing plants for homes, farms and gardens.'},
  {title:'Ornamental Plants',text:'Beautiful plants to enhance gardens and outdoor spaces.'},
  {title:'Flowering Plants',text:'Colourful flowering varieties to brighten your surroundings.'},
  {title:'Avenue Plants',text:'Plants suitable for roadsides, institutions and landscaping.'},
  {title:'Garden Plants',text:'Greenery for homes, commercial spaces and landscape projects.'}
 ]
 return <>
  <SEO title="About Us" description="Learn about Sri Ramanjaneya Nursery and owner Karri Venkateswara Rao across four branches in Andhra Pradesh."/>
  <PageIntro image="/images/about-banner.png" eyebrow="Our roots" title={<>A passion for plants.<br/><em>A love for life.</em></>} description="Quality plants, honest guidance and a commitment to help every space grow greener."/>
  <section className="section-pad">
   <div className="container-site grid md:grid-cols-2 gap-14 items-center">
    <Reveal><div className="image-wrap aspect-4/3 max-h-147.5"><img className="plant-image object-contain!" src="/images/about-nursery.png" alt="Sri Ramanjaneya Nursery sign and plant fields"/></div></Reveal>
    <Reveal>
     <p className="eyebrow">Growing Nature, Creating Green Futures</p>
     <h2 className="serif text-4xl md:text-5xl text-[#234b35] mt-4 leading-tight">Growing greener spaces, one plant at a time.</h2>
     <p className="text-[#78847a] leading-7 mt-6">Welcome to Sri Ramanjaneya Nursery, your trusted destination for quality plants and greenery in the Kadiyam nursery region of Andhra Pradesh.</p>
     <p className="text-[#78847a] leading-7 mt-4">Located at Kadiyapulanka to Pottilanka Road, we are passionate about bringing nature closer to every home, garden, landscape and community. Our nursery offers fruit plants, ornamental plants, flowering plants and avenue plants, with a focus on healthy plants and the right choices for every space.</p>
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
      <p className="text-[#78847a] leading-7 mt-5 max-w-4xl">With a passion for plants and horticulture, Sri Ramanjaneya Nursery aims to make quality plants accessible to individuals, gardening enthusiasts, landscapers and businesses. Our nursery features extensive plant collections, well-maintained growing areas and greenhouse facilities, reflecting our commitment to nurturing healthy greenery.</p>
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
    <Reveal><p className="eyebrow text-[#c8d6bd]!">Our Branches</p><h2 className="serif text-3xl md:text-4xl mt-3">We proudly serve across our branches</h2><div className="grid grid-cols-2 gap-3 mt-8">{['Veeravaram','Dulla','Muramunda','Editha'].map(branch=><div key={branch} className="border border-white/20 px-5 py-4 text-sm">{branch}</div>)}</div></Reveal>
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
  <SEO title="Gardening" description="Gardening tips, plant care advice and inspiration from Sri Ramanjaneya Nursery."/>
  <PageIntro image="/images/gardening/gardening-01.png" eyebrow="Grow with confidence" title={<>Good things grow<br/>with <em>care.</em></>} description="A few simple habits can make gardening more joyful. Start with these practical tips for a healthier, happier garden."/>
  <section className="section-pad"><div className="container-site"><div className="grid sm:grid-cols-2 gap-5">{tips.map((t,i)=><Reveal key={t.title} delay={i*.06}>
   <div className="bg-[#f0f2eb] h-full overflow-hidden rounded-sm">
    <div className="image-wrap aspect-16/10"><img src={t.image} alt={t.title} loading="lazy" className="plant-image"/></div>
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
export function Gallery(){const [selected,setSelected]=useState(null);return <><SEO title="Gallery" description="Explore a visual collection of plants, greenery and garden inspiration from Sri Ramanjaneya Nursery."/><PageIntro image="/images/gallery-banner.png" eyebrow="A visual diary" title={<>A world in<br/><em>full bloom.</em></>} description="A little inspiration for your next green corner. Browse these garden and plant moments."/><section className="section-pad"><div className="container-site"><div className="columns-2 md:columns-3 gap-4 space-y-4">{gallery.map((src,i)=><Reveal key={src} delay={(i%3)*.05}><button onClick={()=>setSelected(src)} className="image-wrap w-full block break-inside-avoid rounded-sm"><img src={src} alt={`Nursery and garden inspiration ${i+1}`} loading="lazy" className="plant-image h-auto min-h-47.5"/></button></Reveal>)}</div></div></section>{selected&&<div className="fixed inset-0 z-80 bg-[#10251b]/95 p-5 grid place-items-center" onClick={()=>setSelected(null)}><button aria-label="Close image" className="absolute top-6 right-6 text-white"><X size={28}/></button><img src={selected} alt="Selected gallery image" className="max-w-full max-h-[85vh] object-contain"/></div>}</>}
export function Blog(){return <><SEO title="Blog" description="Read practical plant care tips, gardening ideas and green inspiration from Sri Ramanjaneya Nursery."/><PageIntro image="/images/blog/blog-04.png" eyebrow="The garden journal" title={<>A little knowledge.<br/><em>A lot of growth.</em></>} description="Ideas, tips and simple inspiration to help you make more room for nature."/><section className="section-pad"><div className="container-site grid md:grid-cols-3 gap-8">{articles.map((a,i)=><Reveal key={a.title} delay={i*.06}><article><div className="image-wrap aspect-5/4"><img className="plant-image" src={a.image} alt={a.title}/></div><p className="eyebrow mt-5">{a.category}</p><h2 className="serif text-2xl text-[#234b35] leading-snug mt-2">{a.title}</h2><p className="text-sm text-[#78847a] leading-6 mt-3">{a.excerpt}</p><span className="inline-flex items-center gap-2 text-xs font-bold mt-5">Read article <ArrowRight size={14}/></span></article></Reveal>)}</div></section></>}
export function Contact(){const [form,setForm]=useState({name:'',phone:'',message:''});const [error,setError]=useState('');function submit(e){e.preventDefault();if(!form.name.trim()||!form.phone.trim()||!form.message.trim()){setError('Please complete all fields.');return}const msg=`Hello Sri Ramanjaneya Nursery!\nName: ${form.name}\nPhone: ${form.phone}\nEnquiry: ${form.message}`;window.open(`https://wa.me/919885223243?text=${encodeURIComponent(msg)}`,'_blank','noopener,noreferrer')}
return <><SEO title="Contact Us" description="Contact Sri Ramanjaneya Nursery in Veeravaram, Dulla, Muramunda and Editha on 9885223243, 9966488419 or 9985756367."/><PageIntro eyebrow="We would love to hear from you" title={<>Let’s grow<br/><em>something good.</em></>} description="Ask about plant availability, pricing or choosing the right plants for your home, garden or project."/><section className="section-pad"><div className="container-site grid lg:grid-cols-5 gap-12"><div className="lg:col-span-2"><p className="eyebrow">Get in touch</p><h2 className="serif text-4xl text-[#234b35] mt-3">Come say hello.</h2><p className="text-sm text-[#78847a] leading-7 mt-5">We are happy to help you find the right plants for your home, garden or landscaping project.</p><div className="grid gap-6 mt-9"><div className="flex gap-4"><MapPin className="text-[#78906d] shrink-0"/><div><b className="text-sm">Address</b><p className="text-sm text-[#78847a] mt-1">Kadiyapulanka to Pottilanka Road,<br/>Andhra Pradesh, India</p></div></div><div className="flex gap-4"><Phone className="text-[#78906d] shrink-0"/><div><b className="text-sm">Phone / WhatsApp</b><a href="tel:+919885223243" className="text-sm text-[#78847a] mt-1 block">98852 23243 · WhatsApp</a><a href="tel:+919966488419" className="text-sm text-[#78847a] mt-1 block">99664 88419</a><a href="tel:+919985756367" className="text-sm text-[#78847a] mt-1 block">99857 56367</a></div></div><div className="flex gap-4"><Clock className="text-[#78906d] shrink-0"/><div><b className="text-sm">Owner / Contact Person</b><p className="text-sm text-[#78847a] mt-1">Karri Venkateswara Rao</p></div></div></div></div><div className="lg:col-span-3 bg-[#f0f2eb] p-7 md:p-10"><h3 className="serif text-3xl text-[#234b35]">Send an enquiry</h3><p className="text-xs text-[#78847a] mt-2 mb-7">Your message will open in WhatsApp for you to send.</p><form onSubmit={submit} className="grid sm:grid-cols-2 gap-4"><label className="text-xs font-bold text-[#53674f]">Your name<input className="field block mt-2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label className="text-xs font-bold text-[#53674f]">Phone number<input className="field block mt-2" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="Your mobile number"/></label><label className="sm:col-span-2 text-xs font-bold text-[#53674f]">How can we help?<textarea className="field block mt-2 min-h-32 resize-y" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="Tell us what plants or gardening help you are looking for..."/></label><div className="sm:col-span-2">{error&&<p className="text-red-700 text-xs mb-3">{error}</p>}<button className="btn-primary" type="submit">Send via WhatsApp <ArrowUpRight size={15}/></button></div></form></div></div></section><section className="pb-20"><div className="container-site"><div className="text-center mb-8"><p className="eyebrow mb-3">Our locations</p><h2 className="serif text-3xl md:text-4xl text-[#234b35] border-b-2 border-[#b08a5b] inline-block pb-2">Visit one of our branches</h2></div><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">{['Veeravaram','Dulla','Muramunda','Editha'].map((branch,i)=><div key={branch} className="group relative overflow-hidden rounded-sm border border-[#d8dfd2] bg-[#eef2e7] p-6 min-h-40 shadow-[0_10px_28px_rgba(35,75,53,.07)] hover:border-[#234b35] hover:bg-[#234b35] hover:text-white hover:-translate-y-1 transition duration-300"><span className="inline-grid w-10 h-10 place-items-center rounded-full bg-[#234b35] text-white text-xs font-bold tracking-[.12em] group-hover:bg-[#dce7cc] group-hover:text-[#234b35] transition">0{i+1}</span><h3 className="serif text-2xl text-[#234b35] mt-5 group-hover:text-white transition">{branch}</h3><p className="text-xs text-[#78847a] mt-2 group-hover:text-white/70 transition">Sri Ramanjaneya Nursery</p></div>)}</div><div className="bg-[#e9eddf] p-3"><iframe title="Map showing Kadiyapulanka to Pottilanka Road" src="https://www.google.com/maps?q=Kadiyapulanka%20to%20Pottilanka%20Road%2C%20Andhra%20Pradesh&output=embed" width="100%" height="360" style={{border:0}} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/></div><p className="text-xs text-[#879184] mt-3">Branches: Veeravaram · Dulla · Muramunda · Editha</p></div></section></>}
