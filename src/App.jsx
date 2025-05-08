
import './App.css'
import Banner from './Component/Banner/Banner'
import Blog from './Component/Blog/Blog'
import Footer from './Component/Footer/Footer'
import Navbar from './Component/Navbar/Navbar'
import Cart from './Component/Cart/Cart'
import { ToastContainer, toast } from 'react-toastify'


import { useState } from 'react'


function App() {
  const [selectItem,setSelectItem]=useState([]);
  const [price, setPrice] = useState(0);
  const handleclick=(product,currentBidPrice)=>{
    
    
    setSelectItem([...selectItem,product])
    setPrice((price) => price + currentBidPrice);
    
  }
  const handleDelete=(id,currentBidPrice) =>{
    
    const removeItem = selectItem.filter(p => p.id!==id)
    setSelectItem(removeItem);
    setPrice((price) => price - currentBidPrice)

  }
  const removenotify = () =>{
    
    toast.error("Remove Cart Item"),{
      
    };
  } 
    

  const addNotify = () => 
    
    toast.success("Add Cart Item");
  
  
  

  return (
    <>
      
    <div className='container mx-auto poppins-regular'>
      <Navbar></Navbar>
    </div>
      <div className='poppins-regular'>
      <Banner></Banner>
      </div>  
      <section className='bg-[#EBF0F5] pb-6 poppins-regular '>
      <div className='container mx-auto'>
        <h1 className='text-2xl font-bold pt-24'>Active Auctions</h1>
        <p className='text-lg mb-6'>Discover and bid on extraordinary items </p>
        <div className='flex gap-26'>
        <div>
          <Blog handleclick={handleclick}  selectItem={selectItem} addNotify={addNotify}></Blog>
        </div>
        <div className='text-xl font-bold'>
        
          <Cart  selectItem={selectItem} handleDelete={handleDelete} notify={removenotify} price={price}></Cart>
        </div>
        </div>
      </div>
      

      </section>
      <div className='poppins-regular'>
        <Footer></Footer>
      </div>
    
      
      <ToastContainer />
      
    </>
  )
}

export default App
