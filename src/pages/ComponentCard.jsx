import { useState } from "react";
const ComponentCard = ({ dis, images, price, disPrice, discription }) => {
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div
      onMouseEnter={() => images[1] && setMainImage(images[1])}
      onMouseLeave={() => setMainImage(images[0])}
      id="contaner-card"
      className=" font-Poppine xl:w-[300px]  lg:w-[250px] md:w-[190px] sm:w-[180px] w-[180px]  object-fit-cover relative "
    >
      {dis && (
        <div id="discount">
          <p className="absolute top-0 text-white bg-red-500 rounded-[5px] m-3 px-[10px] py-[3px]">
            {dis}%
          </p>
        </div>
      )}

      <img
        className="xl:h-[400px] lg:h-[360px] md:h-[300px] sm:h-[260px] h-[260px]  object-cover w-full"
        src={mainImage}
        alt="product"
      />
      <div className="flex justify-between px-[15px] pt-[15px]">
        <div className="xl:flex xl:gap-[10px] lg:flex md:gap-[10px] md:flex lg:gap-[10px]">
          <p className="text-red-500 font-semibold">US ${price}</p>
          {disPrice && (
            <del className="text-black font-normal">US ${disPrice}</del>
          )}
        </div>
        <div>
          <i className="fa-regular fa-heart icon-heart cursor-pointer"></i>
        </div>
      </div>
      <p
        className="xl:font-semibold lg:font-semibold   px-[15px] xl:w-[250px] lg:w-[250px] md:w-[200px] sm:w-[200px] sm:line-clamp-2 w-[120px]
  md:truncate md:whitespace-nowrap md:overflow-hidden md:text-ellipsis text-[12px] xl:text-[18px]  lg:text-[18px]   sm:text-[12px]  md:text-[14px]   truncate whitespace-nowrap overflow-hidden text-ellipsis
  "
      >
        {discription}
      </p>

      <div className="flex gap-[10px] px-[15px] py-[10px] justify-start items-center">
        <div className="bg-red-500 w-[15px] h-[15px] rounded-[3px]"></div>
        <div className="bg-black w-[15px] h-[15px] rounded-[3px]"></div>
        <h1>+</h1>
      </div>
    </div>
  );
};

export default ComponentCard;
