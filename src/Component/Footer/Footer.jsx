import React from 'react';

const Footer = () => {
    return (
        <div>
            <footer className="footer footer-horizontal footer-center bg-[#FFFFFF] text-primary-content p-10 pt-26">
  <aside>
  <a className="text-xl text-[#003EA4] font-bold">Auction<span className='text-[#FFD337]'>Gallery</span></a>
  <ul className="flex gap-4 text-black">
      <li><a>Bid.</a></li>
      <li><a>Win.</a></li>
      <li><a>Own.</a></li>
      
    </ul>
    <div>
    <ul className="flex gap-4 text-black">
      <li><a>Home</a></li>
      <li><a>Auctions</a></li>
      <li><a>Catagories</a></li>
      <li><a>How to works</a></li>

    </ul>
    </div>
    <p className='text-black'>© ActionHub {new Date().getFullYear()} - All right reserved</p>
  </aside>
  
</footer>
            
        </div>
    );
};

export default Footer;