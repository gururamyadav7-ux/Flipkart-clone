import { useEffect, useState } from "react";

const CardBanner = (props) => {
  const [time, setTime] = useState({
    hour: 5,
    minute: 59,
    second: 59,
  });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { hour, minute, second } = prev;

        if (hour === 0 && minute === 0 && second === 0) {
          clearInterval(interval);
          return prev;
        }

        if (second > 0) {
          second--;
        } else if (minute > 0) {
          minute--;
          second = 59;
        } else if (hour > 0) {
          hour--;
          minute = 59;
          second = 59;
        }

        return { hour, minute, second };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      <div className=" w-full h-auto">
        <img className="w-full" src={props.img} alt="" />
      </div>
      <div className="bg-amber-50 text-[10px] flex items-center justify-center py-3 mt-3 sm:text-[1rem]">
        <p>
          Epic sale inds in
          <span className="bg-blue-600 text-white py-1 px-2 rounded-[5px] ml-2 w-10 h-10">
            {time.hour}
          </span>{" "}
          hor{" "}
          <span className="bg-blue-600 text-white px-2 py-1 rounded-[5px] ml-2">
            {time.minute}
          </span>{" "}
          min{" "}
          <span className="bg-blue-600 text-white py-1  px-2 rounded-[5px] ml-2">
            {time.second}
          </span>{" "}
          sec
        </p>
      </div>
    </div>
  );
};

export default CardBanner;
