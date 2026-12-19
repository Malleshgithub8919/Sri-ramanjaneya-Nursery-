import { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Header, Footer, WhatsAppFloat } from './components/Layout'
import Home from './pages/Home'
import { Plants, PlantDetail } from './pages/Plants'
import { About, Gardening, Gallery, Blog, Contact } from './pages/OtherPages'
function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'auto'})},[pathname]);return null}
function AnimatedRoutes(){const location=useLocation();return <AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-5}} transition={{duration:.2}}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/plants" element={<Plants/>}/><Route path="/plants/:id" element={<PlantDetail/>}/><Route path="/gardening" element={<Gardening/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/blog" element={<Blog/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes></motion.main></AnimatePresence>}
export default function App(){return <><Header/><ScrollToTop/><AnimatedRoutes/><Footer/><WhatsAppFloat/></>}
