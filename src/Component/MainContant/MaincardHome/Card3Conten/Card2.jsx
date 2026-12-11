import { FaArrowDown } from "react-icons/fa";
import img2 from "../../Card2Img";

const Card2 = () => {
  return (
    <>
      {img2.map(
        (
          { url, name, detels, discount, crrountAmount, bankOfferAmont },
          index,
        ) => (
          <div key={index} className="sm:p-4 ">
            <div className="flex items-center justify-center">
              <img className="sm:w-80" src={url} alt="" />
            </div>
            <div className="mt-4">
              <div className="flex items-center  sm:gap-2">
                <span className="text-[10px] font-bold sm:text-[16px]">
                  {name}
                </span>
                <p className="text-gray-500 text-[10px] sm:text-[15px] ml-1">
                  {detels}
                </p>{" "}
              </div>
              <div className="flex gap-1">
                <span className="text-green-500 font-bold flex">
                  {" "}
                  <FaArrowDown className="pt-1" />
                  50%
                </span>
                <span className="line-through text-[12px] sm:text-[16px]">
                  {discount}
                </span>
                <span className="flex  items-center  font-bold text-[12px] sm:text-[16px] ml-1">
                  ₹{crrountAmount}
                </span>
              </div>
              <div className="flex">
                <span className="flex  items-center text-[10px] sm:text-[12px] font-bold text-blue-500">
                  ₹{bankOfferAmont}
                </span>{" "}
                <p className="text-blue-500 ml-1 text-[10px] sm:text-[15px]">
                  With Bank offer + more
                </p>
              </div>
            </div>
          </div>
        ),
      )}
    </>
  );
};

export default Card2;
