

const Productitem = ({product,handleclick, addNotify,selectItem}) => {
    
    const {image, title, currentBidPrice, timeLeft,id} = product;
    const handleSelect=()=>{
      handleclick(product,currentBidPrice);
      
    }
    const isAddedToCart = selectItem.some((item) => item.id === id);
    
    
    
    return (
        <div>
            
            <div className="grid grid-cols-9 gap-2  border-t-2 border-gray-900 py-2 pl-4  ">
      <div className="col-span-6 p-r-4 text-lg rounded-lg border-gray-200 text-black">
        

        <div className='flex gap-4'>
        <img src={image} alt="" className="w-24 h-24 rounded-lg" />
        <p className="col-span-2 py-4 ">{title}</p>
        </div>
      </div>
      
      <p className="text-center font-medium py-4">${currentBidPrice}</p>
      <p className=" font-medium py-4">{timeLeft}</p>

      <button disabled={isAddedToCart} onClick={() => { handleSelect(); addNotify(); }} className={`mx-10 my-2 w-[1.8em] h-[1.8em] ${
                            isAddedToCart ? " cursor-not-allowed" : "cursor-pointer"
                        }`}>
      <svg className="size-[1.8em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><g strokeLinejoin="round" strokeLinecap="round" strokeWidth="2" fill={isAddedToCart ? "red" : "none"} stroke='red'><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></g></svg>
    </button>
    
        
        
            
        </div>
    </div>
    );
};

export default Productitem;