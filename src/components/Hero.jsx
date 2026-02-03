import React from "react";
import Slider from "react-slick";

function Hero() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true
  };

  return (
    <section className="overflow-hidden">
      <Slider {...settings}>

        {/* SLIDE 1 */}
        <div>
          <div className="h-[70vh] bg-[#F2F0FF] flex justify-between items-center px-40">
            <div>
              <span className="text-red-500 text-sm">
                Best Furniture for Your Castle...
              </span>

              <h1 className="font-bold text-5xl mt-4 leading-tight">
                New Furniture Collection <br />
                Trend in 2020
              </h1>

              <button className="bg-[#FB2E86] px-10 py-4 text-white mt-6">
                Shop Now
              </button>
            </div>

            <img
              src="/images/hero.png"
              alt="Hero Furniture"
              className="h-400px aspect-square object-contain"
            />
          </div>
        </div>

        {/* SLIDE 2 */}
        <div>
          <div className="h-[70vh] bg-[#EEEAFD] flex justify-between items-center px-40">
            <div>
              <span className="text-red-500 text-sm">
                Modern Interior Design
              </span>

              <h1 className="font-bold text-5xl mt-4 leading-tight">
                Stylish Furniture <br />
                For Your Home
              </h1>

              <button className="bg-[#FB2E86] px-10 py-4 text-white mt-6">
                Explore Now
              </button>
            </div>

            <img
              src="/images/hero.png"
              alt="Modern Furniture"
              className="h-400px aspect-square object-contain"
            />
          </div>
        </div>

      </Slider>
    </section>
  );
}

export default Hero;
