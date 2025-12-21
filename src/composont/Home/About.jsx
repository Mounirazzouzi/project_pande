import React from "react";
import bgd from "../../assets/images/bag.png";
function About() {
  return (
    <div className="p-[20px] h-[90vh] flex items-center flex-wrap justify-around" >
      <div className="bgd">
        <img className="w-[320px] md:w-[320px] lg:w-[380px]" src={bgd} alt="" />
      </div>
      <div className=" w-full md:w-full lg:w-[40%] px-4 text-justify">
        <h2 className="h1">Panda Morocco</h2>
        <p className="text-stone-300">
          At Panda Morocco, we redefine fast food with bold flavors and trusted
          quality. Every meal is carefully prepared using fresh ingredients to
          deliver a delicious experience you can rely on. Whether you’re at
          home, at work, or hanging out with friends, Panda Morocco brings great
          taste straight to your door—fast, hot, and on time. Because for us,
          great food isn’t just about flavor, it’s about the full experience:
          quality, speed, and value. Order now and let the Panda handle your
          hunger
        </p>
      </div>
    </div>
  );
}

export default About;
