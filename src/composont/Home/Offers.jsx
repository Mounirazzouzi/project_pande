import React from "react";
import CredOffer from "../CredOffer";
import { ApiOffers } from "../../assets/assets";

function Offers() {
  return (
    <div className="w-full py-[20px] flexw gap-4">
      {ApiOffers.map((t, index) => (
        <div>
          <CredOffer key={index} imag={t.img} Tatel={t.tel} prix={t.prix} />
        </div>
      ))}
    </div>
  );
}

export default Offers;
