import React from 'react'
import heroImg from "../assets/rabbit-hero.webp";
const Hero = () => {
  return (
    <div
  className=" md:h-120 md:bg-cover bg-contain bg-no-repeat md:bg-center flex items-center justify-center"
  style={{
    backgroundImage: `url(${heroImg})`,
  }}
>
  <div className="text-white text-center">
    <h1 className="text-6xl font-bold">VACATION READY</h1>
    <p>Explore our vacation-ready outfits.</p>

    <button className="bg-white text-black px-4 py-2 mt-4">
      Shop Now
    </button>
  </div>
</div>
  )
}

export default Hero