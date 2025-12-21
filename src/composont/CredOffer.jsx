import React from "react";

function CredOffer(props) {

 const shops = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingProduct = cart.find(
    (item) => item.imag === props.imag
  );

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({
      imag: props.imag,
      prix: props.prix,
      quantity: 1,
    });
  }

  // Save the basket
  localStorage.setItem("cart", JSON.stringify(cart));

  // Calculate the total number
  const totalCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Save the number
  localStorage.setItem("cartCount", totalCount);

  // Send an event to update Nav
  window.dispatchEvent(new Event("cartUpdated"));
};


  return (
    <div className="w-[260px] bg-zinc-900 pb-4 sha rounded-lg text-center hov">
      <img
        className="w-[260px] h-[260px] rounded-lg"
        src={props.imag}
        alt={props.tel}
      />

      <div className="information flexw p-[8px]">
        <h3 className="h2">{props.Tatel}</h3>
        <p className="text-[#00ff00]">{props.prix} MAD</p>
      </div>

      <button className="but w-[80%] sha" onClick={shops}>
        Add to cart
      </button>
    </div>
  );
}

export default CredOffer;
