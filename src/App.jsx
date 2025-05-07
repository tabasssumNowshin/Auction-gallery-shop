
import './App.css'
import Banner from './Component/Banner/Banner'
import Blog from './Component/Blog/Blog'
import Footer from './Component/Footer/Footer'
import Navbar from './Component/Navbar/Navbar'
import Cart from './Component/Cart/Cart'
import { ToastContainer,toast } from "react-toastify";

import { useState } from 'react'


function App() {
  const [selectItem,setSelectItem]=useState([]);
  const [price, setPrice] = useState(0);
  const handleclick=(product,currentBidPrice)=>{
    const bidPrice = JSON.parse(currentBidPrice);
    
    setSelectItem([...selectItem,product])
    setPrice((prevPrice) => prevPrice + bidPrice);
  }
  const handleDelete=(id) =>{
    const removeItem = selectItem.filter(p => p.id!==id)
    setSelectItem(removeItem)



  }
  
  

  return (
    <>
      
    <div className='container mx-auto'>
      <Navbar></Navbar>
    </div>
      <div>
      <Banner></Banner>
      </div>  
      <div className='container mx-auto'>
        <h1 className='text-2xl font-bold mt-24'>Active Auctions</h1>
        <p className='text-lg mb-6'>Discover and bid on extraordinary items </p>
        <div className='flex gap-26'>
        <div>
          <Blog handleclick={handleclick}></Blog>
        </div>
        <div className='text-xl font-bold'>
        <div>
            {/* Other components */}
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
          <Cart selectItem={selectItem} handleDelete={handleDelete} price={price}></Cart>
        </div>
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    
      
     
      
    </>
  )
}

export default App
