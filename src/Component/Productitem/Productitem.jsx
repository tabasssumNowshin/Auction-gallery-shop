import React from 'react';

const Productitem = ({product}) => {
    const {img, item, current_bid, time_left} = product;
    return (
        <div>
            
            <div className="grid grid-cols-9 gap-2  border-t-2 border-gray-100 py-2 pl-4  ">
      <div className="col-span-6 p-r-4 text-lg rounded-lg border-gray-100 text-black">
        

        <div className='flex gap-4'>
        <img src={img} alt="" className="w-24 h-24 rounded-lg" />
        <p className="col-span-2 py-4 ">{item}</p>
        </div>
      </div>
      
      <p className="text-center font-medium py-4">{current_bid}</p>
      <p className="text-center font-medium py-4">{time_left}</p>
        
        
            
        </div>
    </div>
    );
};

export default Productitem;