import { useState, useEffect } from "react";
import ScrillCardItem from "./ScrillCardItem";

const ScrollCard = () => {
  const img = [
    "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/d174a34d3b54878c.png?q=60",
    "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/ea0c00a54fe14dcb.png?q=60",
    "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/24442c3c0ac18e38.png?q=60",
    "https://rukminim1.flixcart.com/fk-p-flap/3200/1560/image/d6641a6606900edf.png?q=60",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % img.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <div>
        <div className=" w-full rounded-[10px]  ">
          <ScrillCardItem img={img[index]} />
        </div>
        <div className=" flex gap-5 py-4 items-center justify-center">
          <span className=" dotBg1 w-2 h-2 rounded-full bg-blue-900 "></span>
          <span className=" w-2 h-2 rounded-full bg-blue-900 "></span>
          <span className=" w-2 h-2 rounded-full bg-blue-900 "></span>
          <span className=" w-2 h-2 rounded-full bg-blue-900 "></span>
        </div>
      </div>
    </div>
  );
};

export default ScrollCard;
