import { useEffect, useState } from "react";
import bg1 from "../assets/1.jpg";
import bg2 from "../assets/2.jpg";
import bg3 from "../assets/3.jpg";
const images = [bg1, bg2, bg3];
//------------

import zando from "../assets/Zando.jpg";
import ten11 from "../assets/Ten11.jpg";
import rout from "../assets/Rout.jpg";
import tree from "../assets/361.jpg";
import gaton from "../assets/Gaton.jpg";
const comShop = [zando, ten11, rout, tree, gaton];
//-------------------------

import p1 from "../assets/Group/casual-men.jpg";
import p2 from "../assets/Group/casual.jpg";
import p3 from "../assets/Group/lifestyle-men.jpg";
import p4 from "../assets/Group/sportlife-men.jpg";
import p5 from "../assets/Group/women.jpg";
import p6 from "../assets/Group/sportlife-men.jpg";
const conNect = [p1, p2, p3, p4, p5, p6];

import { Link } from "react-router-dom";

const HeroSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="">
        <div className="flex justify-center pt-[39px]  ">
          <section
            className="xl:w-[1300px] xl:h-[600px] xl:px-[100px] lg:w-full lg:h-[600px] md:w-full md:h-[400px] sm:w-full sm:h-[400px] w-full h-[200px] bg-cover bg-center flex justify-center items-center transition-all duration-1000"
            style={{ backgroundImage: `url(${images[currentIndex]})` }}
          ></section>
        </div>
        <main>
          {/* product */}
          <section className="xl:px-[100px] lg:px-[100px] md:px-[0px] sm:px-0 px-0">
            <div className="flex justify-between items-center ">
              {comShop.map((img, index) => (
                <Link key={index} className="flex">
                  <img className="w-[140px] " src={img} alt="" />
                </Link>
              ))}
            </div>
          </section>
          <section className="xl:px-[100px] lg:px-[100px] md:px-0 sm:px-0 px-0">
            <div className="flex justify-center  items-center">
              <div className="grid grid-cols-3 lg:gap-[40px] xl:gap-[40px] md:gap-[40px] sm:gap-[40px] gap-[10px] ">
                {conNect.map((img, index) => (
                  <Link key={index}>
                    <img className="w-[400px]" src={img} alt="" />
                  </Link>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
};

export default HeroSection;
