import React from 'react';


const Cart = ({selectItem,price,handleDelete}) => {
    
    
    return (
        <div className='border-2 border-gray-100 p-6'>
            <div className='pb-6 border-b-2 border-gray-200'>
                <div className='flex gap-2'>
                    <img className='w-[32px]' src="fvrt-icon.png" alt="" />
                    <h1 className='text-2xl'>Favourite Item</h1>
                </div>
            </div>

            {
                selectItem.length==0 ?(
                <div className='font-medium my-6 border-b-2 border-gray-200'>
                    <h3 className='text-2xl text-center'>No Favourite Yet</h3>
                    <p className='mb-6'>Click the heart icon on any item to add it to your favorites</p>
    
                </div>
                ):
                (
                    selectItem.map((item) =>
                        <div>
                            <div className='border-2 border-gray-200 p-4 m-4 shadow-xl'>
                                <div className='flex justify-between'>
                                <h2 className='text-xl font-medium'>{item.title}</h2>
                                <button onClick={()=>handleDelete(item.id)} >
                                 <img className='w-[30px]' src="Delete.png" alt="" />
                                </button>
                                </div>
                                <div className='flex justify-around py-4 font-bold font-xl'>
                                    <p>${item.currentBidPrice}</p>
                                    <p>Bid:{item.bidsCount}</p>
                                </div>
                                <div>
                                
                                </div>


                            </div>
                    
                        </div>
                
                    )
                )
                
            }    
                    
            
            
            
                <div className='flex justify-around'>
                    <p>Total Bid Ammount: </p>
                    <p>${price}</p>
                </div>
            
        </div>
    );
};

export default Cart;