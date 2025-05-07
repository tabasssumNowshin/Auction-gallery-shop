
import './App.css'
import Banner from './Component/Banner/Banner'
import Blog from './Component/Blog/Blog'
import Footer from './Component/Footer/Footer'
import Navbar from './Component/Navbar/Navbar'
import Cart from './Component/Cart/Cart'

function App() {
  

  return (
    <>
      
    <div className='container mx-auto'>
      <Navbar></Navbar>
    </div>
      <div>
      <Banner></Banner>
      </div>  
      <div className='container mx-auto'>
        <div>
          <Blog></Blog>
        </div>
        <div>
          <Cart></Cart>
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    
      
     
      
    </>
  )
}

export default App
