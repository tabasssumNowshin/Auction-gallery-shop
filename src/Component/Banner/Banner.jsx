import React from 'react';

const Banner = () => {
    return (
        <section>
            
            <div
  className="hero min-h-[80vh] my-4"
  style={{
    backgroundImage:
      "url(./img/Banner-min.jpg)",
    
  }}

>
  
   <div className='container mx-auto text-left'>
      <h1 className="text-2xl font-semibold text-[#FFFFFF]">Bid on Unique Items from <br /> Around the World</h1>
      <p className="py-4 text-[#FFFFFF] ">
      Discover rare collectibles, luxury goods, and vintage <br />treasures in our curated auctions...
      </p>
      <button className="btn text-black rounded-4xl bg-[#FFFFFF] ">Explore Auctions</button>
    </div>
</div>
            
        </section>
    );
};

export default Banner;