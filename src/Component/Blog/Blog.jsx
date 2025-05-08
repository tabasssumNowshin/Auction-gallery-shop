import React, { useEffect, useState } from 'react';
import Productitem from '../Productitem/Productitem';



const Blog = ({handleclick,addNotify}) => {
    const [products,setProduct]=useState([])
    

    useEffect(()=>{
        fetch("Blog.json")
        .then(res => res.json())
        .then(data =>setProduct(data))
    },[]);

    return (
        
        <div className='border-2 border-gray-900'>
          
            
          
            <div className="border-1 py-6 border-gray-900 ">
              <div className="grid grid-cols-9    font-medium  text-black text-xl">
                <h3 className="col-span-6 text-center font-bold">Item </h3>
                <h3 className="text-center">Current Bid</h3>
                <h3 className="text-center">Time Left</h3>
                <h3 className="text-center">Bid Now</h3>
              </div>
              </div>
             
          
            
            <div>
                {
                  products.map((product) => <Productitem key={product.bidsCount} product = {product} handleclick={handleclick} addNotify={addNotify}></Productitem>)  
                }

            </div>


        </div>
                

           
            
        
        
    );
};

export default Blog;