import { useLocation, useParams } from "react-router-dom";
import { dataZando } from "../../data/data";
import { useEffect, useState } from "react";
import TitleCard from "./TitleCard";

const DetailShirt = () => {
  const location = useLocation();
  const { id } = useParams();

  const products = dataZando.find((d) => d.id == id);
  if (!products) return <p className="text-center">Product Not found</p>;

  const { dis, images, price, disPrice, discription } = products;

  useEffect(() => {
    if (products) {
      document.title = `Zando | ${products.discription}`;
    }
  }, [location.pathname]);

  const [count, setCount] = useState(1);
  const [selectSize, setSelectSize] = useState(null);
  const [mainImage, setMainImages] = useState(images[0]);
  const [favorite, setFavorite] = useState(false);

  const HandlePlus = () => setCount((prev) => prev + 1);
  const HandleMinus = () => setCount((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <main className="font-Poppine pt-[100px] px-4 xl:px-[160px] flex flex-col xl:flex-row xl:gap-[40px] gap-10">
      {/* LEFT IMAGE SECTION */}
      <section className="flex flex-col lg:flex-row gap-4 w-full xl:w-1/2">
        {/* Thumbnail List */}
        <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-visible">
          {images.map((img, index) => (
            <div key={index} className="border overflow-hidden flex-shrink-0">
              <img
                onClick={() => setMainImages(img)}
                className="w-[80px] h-[100px] object-cover cursor-pointer hover:opacity-70 transition"
                src={img}
                alt=""
              />
            </div>
          ))}
        </div>

        {/* Main Image */}
        <div className="flex justify-center items-start w-full">
          <img
            src={mainImage}
            className="w-full max-w-[500px] object-cover fade"
            id="main-img"
            alt=""
          />
        </div>
      </section>

      {/* RIGHT DETAIL SECTION */}
      <section className="w-full xl:w-1/2 max-w-[600px] mx-auto">
        {/* Price */}
        <div className="flex items-center gap-3 text-lg sm:text-xl">
          <p className="text-red-500 font-bold">
            US ${disPrice} <span className="text-black">{dis}</span>
          </p>
          <del className="text-gray-500">US ${price}</del>
        </div>

        {/* Description */}
        <h3 className="pt-4 text-base sm:text-lg">{discription}</h3>

        {/* Color */}
        <h3 className="pt-4 font-semibold text-lg">1 Color available</h3>
        <div className="py-4 flex gap-2 overflow-x-auto">
          {images.map((img, index) => (
            <div
              key={index}
              className="border h-[100px] overflow-hidden flex-shrink-0"
            >
              <img
                onClick={() => setMainImages(img)}
                className="w-[80px] h-[100px] object-cover"
                src={img}
                alt=""
              />
            </div>
          ))}
        </div>

        {/* Size Selector */}
        <div>
          <h3 className="text-lg font-semibold">Size</h3>
          <div className="flex flex-wrap gap-4 text-sm sm:text-base py-4">
            {["XS", "S", "M", "L", "XL", "XXL"].map((size) => (
              <p
                onClick={() => setSelectSize(size)}
                key={size}
                className={`cursor-pointer bg-[#f5f5f5] px-6 py-2 rounded-lg ${
                  selectSize === size ? "bg-black text-white border" : ""
                }`}
              >
                {size === "XS" ? <del>{size}</del> : size}
              </p>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="flex flex-col">
          <h3 className="text-lg">Quantity</h3>
          <div className="flex gap-3 py-4 items-center">
            <button
              onClick={HandleMinus}
              className="bg-[#f5f5f5] px-5 py-2 rounded-lg text-lg"
            >
              -
            </button>
            <span className="bg-[#f5f5f5] px-6 py-2 rounded-lg text-lg">
              {count}
            </span>
            <button
              onClick={HandlePlus}
              className="bg-[#f5f5f5] px-5 py-2 rounded-lg text-lg"
            >
              +
            </button>
          </div>

          {/* Add to Bag + Wishlist */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <button className="bg-black text-white px-6 py-3 w-full sm:w-auto">
              Add to bag
            </button>
            <button onClick={() => setFavorite((prev) => !prev)}>
              {!favorite ? (
                <i className="fa-regular fa-heart text-[32px]"></i>
              ) : (
                <i className="fa-solid fa-heart text-[32px] text-red-500"></i>
              )}
            </button>
          </div>
        </div>

        {/* Additional Info */}
        <section className="pt-6">
          <TitleCard />
        </section>
      </section>
    </main>
  );
};

export default DetailShirt;
