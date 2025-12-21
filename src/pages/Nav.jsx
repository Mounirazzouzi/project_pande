import React, { useEffect, useState } from 'react'
import logo from '../assets/images/logo1.png'
import { Link } from 'react-router-dom'
function Nav() {
  const [count, setCount] = useState(0);
  useEffect(() => {
   // Download the issue on the first time
    const saved = localStorage.getItem("cartCount");
    if (saved) setCount(parseInt(saved));

    // Update the number when a product is added
    const updateCount = () => {
      const saved = localStorage.getItem("cartCount");
      setCount(saved ? parseInt(saved) : 0);
    };

    window.addEventListener("cartUpdated", updateCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCount);
    };
  }, []);
  return (
    <nav className='w-full sticky sha top-0 z-12 flex justify-around items-center py-4'>
        <div className="logo"><img src={logo} width={50} alt="" /></div>
        <div className="link_nav flex gap-10">
            <Link to="/">Home</Link>
            <a href="#about">About</a>
            <Link to="/meun">Meun</Link>
            <a href="#offer">Offers</a>
        </div>
        <div className="shop relative">
            <Link to="/productshop"><i class="fa-solid fa-cart-shopping text-xl "></i>
             {count > 0 && (
          <span className="absolute -top-2 -right-3 bg-red-600 text-white rounded-full px-2 text-sm">
            {count}
          </span>
        )}
            </Link>
        </div>
    </nav>
  )
}

export default Nav