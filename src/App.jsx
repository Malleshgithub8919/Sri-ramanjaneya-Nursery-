import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { Header, Footer, WhatsAppFloat } from './components/Layout'
import Home from './pages/Home'
import { Plants, PlantDetail } from './pages/Plants'
import { About, Gardening, Gallery, Blog, BlogPost, Contact, NotFound } from './pages/OtherPages'
import SEO from './seo/SEO'
function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'auto'})},[pathname]);return null}
function AnimatedRoutes(){const location=useLocation();return <AnimatePresence mode="wait"><motion.main id="main-content" key={location.pathname} initial={false} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} transition={{duration:.2}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/plants" element={<Plants/>}/><Route path="/plants/:id" element={<PlantDetail/>}/><Route path="/gardening" element={<Gardening/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/blog" element={<Blog/>}/><Route path="/blog/:slug" element={<BlogPost/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence>}
export default function App(){return <MotionConfig reducedMotion="user"><a className="skip-link" href="#main-content">Skip to main content</a><SEO/><Header/><ScrollToTop/><AnimatedRoutes/><Footer/><WhatsAppFloat/></MotionConfig>}
