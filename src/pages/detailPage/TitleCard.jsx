import { useState } from "react";

const TitleCard = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className=" bg-[#f5f5f5] rounded-[5px] px-[20px] h-[400px] ">
        <div className="flex justify-end  pt-[30px] ">
          <button onClick={() => setIsOpen((prev) => !prev)}>
            {!isOpen ? (
              <i className="fa-solid fa-chevron-down"></i>
            ) : (
              <i className="fa-solid fa-chevron-up"></i>
            )}
          </button>
        </div>

        <article className="grid grid-cols-2 gap-[50px]  pt-[30px] ">
          <div className="flex gap-3  ">
            <img
              className="w-[30px]"
              src="https://zandokh.com/image/catalog/logo/feature-block/fast-delivery.svg"
              alt=""
            />
            <div>
              <h3>Faster Delivery</h3>
              <p>From 1 - 3 Days</p>
            </div>
          </div>
          <div className="flex  gap-3  ">
            <img
              className="w-[30px]"
              src="https://zandokh.com/image/catalog/logo/feature-block/hotline.svg"
              alt=""
            />
            <div>
              <h3>Support hotline</h3>
              <p>(+855) 081 999 716</p>
            </div>
          </div>
          <div className="flex  gap-3  ">
            <img
              className="w-[30px]"
              src="https://zandokh.com/image/catalog/logo/feature-block/payment-form.svg"
              alt=""
            />
            <div>
              <h3>Easy payment</h3>
              <p>Many forms</p>
            </div>
          </div>
        </article>
        <div className="pt-[30px] flex gap-5 flex-col">
          <div className="border-b-1 ">
            <h3 className="pb-[10px]">Product details</h3>
          </div>
          <div className="border-b-1 ">
            <h3 className="pb-[10px]">Online Exchange Polocy</h3>
          </div>
        </div>
      </div>
      {/* ShowProcuct */}
    </>
  );
};

export default TitleCard;
