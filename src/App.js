import { Routes , Route } from 'react-router-dom'
import { useState , useEffect } from 'react'
import Preloader from './components/Preloader.js'
import Home from './home.js'
import IT from './components/IT.js'
import CustomNavbar from './navbar.js'
import C from './c.js'
 import Footer from './footer.js'
 import AOSController from './components/Scrolltop.js'
 import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
 
export default function App () {

const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000); // 3 seconds

    return () => clearTimeout(timer);
  }, []);



   return (
     <>
      <AOSController />
      {loading ? (<Preloader/>
      ):(<div>
      <CustomNavbar />
      <Routes>
        <Route path ='/' element ={<Home />} />
        <Route path ='/about' element = {<IT/>}/>
        <Route path ='/contact' element = {<C/>}/>
        
       
      </Routes>
      <C/>
      <Footer/>
      </div>)}
     </>
   )
 }
