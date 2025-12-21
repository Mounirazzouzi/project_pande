import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductShop() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // تحميل السلة
  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(items);
  }, []);

  // حذف منتج
  const deleteItem = (imag) => {
    const updatedCart = cart.filter((item) => item.imag !== imag);
    setCart(updatedCart);

    // تحديث localStorage
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    // تحديث العدد
    localStorage.setItem("cartCount", updatedCart.length);

    // إشعار الـ Nav
    window.dispatchEvent(new Event("cartUpdated"));
  };

  // حساب المجموع
  const totalPrice = cart.reduce(
    (total, item) => total + item.prix * item.quantity,
    0
  );

  return (
    <div className="pb-[25px] min-h-[70vh] w-[88%]">
      <h1 className="h1">Shopping cart</h1>

      {cart.length === 0 ? (
        <p className="h1">The basket is empty</p>
      ) : (
        <div className="w-full">
          {cart.map((item,index) => (
            <div key={index} className="flexw w-full py-[10px] bg-[#252525]">
              <img src={item.imag} alt="product" width={80} />

              <div className="cart-info">
                <p>Price: {item.prix} MAD</p>
                <p>Quantity: {item.quantity}</p>
                
              </div>
              <p>Total: {item.prix * item.quantity} MAD</p>
              <button
                className="but text-[#f62323]"
                onClick={() => deleteItem(item.imag)}
              >
                delete
              </button>
            </div>
          ))}

          <div className="flexw py-[10px] bg-[#252525]">
            <h2>Total : {totalPrice} MAD</h2>
            <button className="but w-[25%]" onClick={() => navigate("/shop")}>Pay</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductShop;
