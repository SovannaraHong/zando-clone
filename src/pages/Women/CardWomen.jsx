import { Link } from "react-router-dom";
import { dataZando } from "../../data/data";
import CardProd from "../../components/Product/CardProd";
import ComponentCard from "../ComponentCard";

const CardWomen = () => {
  return (
    <>
      <section>
        <div className="lg:px-[0px] xl:px-[100px] md:px-0 sm:px-0 px-0 py-[20px] pt-[70px] ">
          <h1 className="font-Poppine xl:text-[30px] xl:font-bold lg:text-[25px] lg:font-semibold md:text-[25px] md:font-semibold sm:text-[20px] sm:font-semibold font-semibold py-[15px]">
            🔥 Extra Up to 50% Off – Go!
          </h1>
        </div>
        <article className="grid xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 xl:gap-[10px] sm:gap-[6px] px-[10px] place-items-center lg:gap-0 xl:px-[120px] lg:px-0">
          {dataZando
            .filter((item) => item.gender?.includes("Female"))
            .map((card) => (
              <Link to={card.id.toString()} key={card.id}>
                <ComponentCard {...card} />
              </Link>
            ))}
        </article>
      </section>
    </>
  );
};

export default CardWomen;
