
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Home from './Page/Home'
import Header from './Page/Header'
import Footer from './Page/Footer'
import { useEffect, useState } from 'react'
import PackagesList from './Components/PackagesList'
import About from './Page/About'
import { ToastContainer } from 'react-toastify'
import Faq from './Page/Faq'
import Contact from './Page/Contact'
import PackagesDetail from './Page/PackagesDetail'
import Cart from './Page/Cart'
import Like from './Page/Like'
import ScrollToUp from './Page/ScrollToUp'
import LoadingScreen from './Context/LoadingScreen'

export default function App() {
  // AOS
  useEffect(() => {
    AOS.init({
      duration: 1000,
      offset: 100,
      once: false
    })
  }, [])
  // LoadingScreen
  const [loadingScreen, setLoadingScreen] = useState(false)
  const hanldeLoadingScreen = () => {
    setLoadingScreen(true)
  }
  if(!loadingScreen){
    return <LoadingScreen onFinish={hanldeLoadingScreen}/>
  }
  return (
    <BrowserRouter>
      <ToastContainer />
      <ScrollToUp />
      <Header />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/Packages' element={<PackagesList />}></Route>
        <Route path='/Packages/:id' element={<PackagesDetail />}></Route>
        <Route path='/faq' element={<Faq />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/cart' element={<Cart />}></Route>
        <Route path='/like' element={<Like />}></Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}