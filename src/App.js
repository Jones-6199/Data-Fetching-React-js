import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import NavBar from './Components/NavBar';
import OrderConfirmed from './Components/OrderConfirmed';
import OrderNotConfirmed from './OrderNotConfirmed';
import Header from './Components/Header';
import Products from './Components/Products';
import NewsProducts from './NewsProducts';
import News from './Components/News';
import Features from './Components/Features';
function App() {
  return (

    <>
    <div>
      <NavBar />
      
      
      <Routes>
    
    <Route  path='/' element={<Home/>}  />
    <Route path='/About' element={<About/>}  />
    <Route path='/Contact' element={<Contact/>}  />
    <Route path='*' element={<h1>404 Not Found</h1>}  />
    <Route path='/home' element={<NavBar/>}  />
    <Route path='/OrderConfirmed' element={<OrderConfirmed/>}  />
    <Route path='/OrderNotConfirmed' element={<OrderNotConfirmed/>} />
    <Route  path='/Header' element={<Header/>}/>

    <Route path='/Products' element={<Products/>}>
    <Route path='/ProductsFeatures'element={<Features/>} />
    <Route  path='/ProductsNews' element={<News/>}/>
    
    </Route>

    </Routes>
    </div>


  

   
  
  


  </>
  );
}

export default App;
