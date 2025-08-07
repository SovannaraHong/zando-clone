import { Link, useLocation } from "react-router-dom";
import CardProd from "../components/Product/CardProd";
import { dataZando } from "../data/data";
import { useRef } from "react";
import HeroSection from "../components/HeroSection";

const Home = () => {
  const scrollR1 = useRef(null);
  const scrollR2 = useRef(null);
  const scrollR3 = useRef(null);

  const scrollLeft = (ref) => {
    ref.current?.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = (ref) => {
    ref.current?.scrollBy({ left: 300, behavior: "smooth" });
  };
  return (
    <>
      <header>
        <HeroSection />
      </header>

      {/* product-shirt */}
      <section>
        <div className="lg:px-[100px] xl:px-[100px] md:px-0 sm:px-0 px-0 py-[20px]">
          <h1 className="font-Poppine text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-4">
            🔥 Extra Up to 50% Off – Go!
          </h1>

          <section
            ref={scrollR1}
            className=" flex scroll-smooth overflow-auto hidScroll cursor-pointer justify-between xl:gap-[20px] lg:gap-[20px] md:gap-[20px] sm:gap-[20px] gap-[10px] "
          >
            {dataZando.map((card) => (
              <Link to={card.id.toString()} key={card.id}>
                <CardProd {...card} />
              </Link>
            ))}
          </section>
          <div className="relative">
            <i
              onClick={() => scrollRight(scrollR1)}
              className="fa-solid fa-arrow-right hover:bg-black cursor-pointer transition-all duration-300 ease-linear absolute xl:right-15 xl:bottom-[300px] lg:right-15 lg:bottom-[200px] md:right-15 md:bottom-[200px] sm:right-15 sm:bottom-[200px] right-2 bottom-[200px] bg-gray-500 text-white p-[15px] rounded-full text-[15px]"
            ></i>

            <i
              onClick={() => scrollLeft(scrollR1)}
              className="fa-solid hover:bg-black cursor-pointer transition-all duration-300 ease-linea fa-arrow-left absolute xl:left-15 xl:bottom-[300px] lg:left-15 lg:bottom-[200px] md:left-15 md:bottom-[200px] sm:left-15 sm:bottom-[200px] left-2 bottom-[200px] bg-gray-600 text-white p-[15px] rounded-full text-[15px]"
            ></i>
          </div>
        </div>
      </section>
      {/* 🌟 New Season, New Looks. */}
      <section>
        <section>
          <div className="lg:px-[100px] xl:px-[100px] md:px-0 sm:px-0 px-0 py-[20px]">
            <h1 className="font-Poppine text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-4">
              🌟 New Season, New Looks.
            </h1>

            <section
              ref={scrollR2}
              className="flex scroll-smooth overflow-auto hidScroll cursor-pointer justify-between xl:gap-[20px] lg:gap-[20px] md:gap-[20px] sm:gap-[20px] gap-[10px]"
            >
              {dataZando
                .filter((item) => item.stock?.includes("newCollection"))

                .map((card) => (
                  <Link to={card.id.toString()} key={card.id}>
                    <CardProd {...card} />
                  </Link>
                ))}
            </section>
            <div className="relative">
              <i
                onClick={() => scrollRight(scrollR2)}
                className="fa-solid fa-arrow-right hover:bg-black cursor-pointer transition-all duration-300 ease-linear absolute xl:right-15 xl:bottom-[300px] lg:right-15 lg:bottom-[200px] md:right-15 md:bottom-[200px] sm:right-15 sm:bottom-[200px] right-2 bottom-[200px] bg-gray-500 text-white p-[15px] rounded-full text-[15px]"
              ></i>

              <i
                onClick={() => scrollLeft(scrollR2)}
                className="fa-solid hover:bg-black cursor-pointer transition-all duration-300 ease-linea fa-arrow-left absolute xl:left-15 xl:bottom-[300px] lg:left-15 lg:bottom-[200px] md:left-15 md:bottom-[200px] sm:left-15 sm:bottom-[200px] left-2 bottom-[200px] bg-gray-600 text-white p-[15px] rounded-full text-[15px]"
              ></i>
            </div>
          </div>
        </section>

        <section>
          <div className="lg:px-[100px] xl:px-[100px] md:px-0 sm:px-0 px-0 py-[20px]">
            <h1 className="font-Poppine text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold py-4">
              🔥 Extra Up to 50% Off – Go!
            </h1>

            <section
              ref={scrollR3}
              className=" flex scroll-smooth overflow-auto hidScroll cursor-pointer justify-between xl:gap-[20px] lg:gap-[20px] md:gap-[20px] sm:gap-[20px] gap-[10px] "
            >
              {dataZando
                .filter((item) => item.stock?.includes("NewFootwearDrop"))
                .map((card) => (
                  <Link to={card.id.toString()} key={card.id}>
                    <CardProd {...card} />
                  </Link>
                ))}
            </section>
            <div className="relative">
              <i
                onClick={() => scrollRight(scrollR3)}
                className="fa-solid fa-arrow-right hover:bg-black cursor-pointer transition-all duration-300 ease-linear absolute xl:right-15 xl:bottom-[300px] lg:right-15 lg:bottom-[200px] md:right-15 md:bottom-[200px] sm:right-15 sm:bottom-[200px] right-2 bottom-[200px] bg-gray-500 text-white p-[15px] rounded-full text-[15px]"
              ></i>

              <i
                onClick={() => scrollLeft(scrollR3)}
                className="fa-solid hover:bg-black cursor-pointer transition-all duration-300 ease-linea fa-arrow-left absolute xl:left-15 xl:bottom-[300px] lg:left-15 lg:bottom-[200px] md:left-15 md:bottom-[200px] sm:left-15 sm:bottom-[200px] left-2 bottom-[200px] bg-gray-600 text-white p-[15px] rounded-full text-[15px]"
              ></i>
            </div>
          </div>
        </section>
      </section>
    </>
  );
};

export default Home;
