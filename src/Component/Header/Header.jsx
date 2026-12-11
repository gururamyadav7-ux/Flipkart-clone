import { FaLocationDot } from "react-icons/fa6";
import { IoIosArrowBack } from "react-icons/io";

const Header = () => {

  return (
    <div className=" container h-20 bg-white mx-auto flex sm:flex-row flex-col">
      <div className=" h-full w-full sm:w-1/2 flex items-center justify-start gap-4 ">
        <div className=" w-38 h-12 bg-yellow-300 flex items-center justify-center gap-2 p-2 rounded-xl">
          <img
            className="sm:w-6 w-6"
            src="https://rukminim2.flixcart.com/fk-p-flap/52/44/image/d2ecfddf891a3922.png?q=60"
            alt=""
          />
          <img
            className="sm:w-12 w-6  hidden sm:block"
            src="https://rukminim2.flixcart.com/fk-p-flap/92/36/image/31f7e3af490c225f.png?q=60"
            alt=""
          />
        </div>
        <div className=" w-38 h-12 bg-blue-100 flex items-center justify-center gap-2 p-2 rounded-xl">
          <img
            className="sm:w-8 w-10"
            src="https://rukminim2.flixcart.com/fk-p-flap/56/44/image/716adbc920ad1eba.png?q=60"
            alt=""
          />
          <img
            className="sm:w-12 w-12 hidden sm:block"
            src="https://rukminim2.flixcart.com/fk-p-flap/96/36/image/256fdf0144fd6d52.png?q=60"
            alt=""
          />
        </div>
        <div className=" w-38 h-12 bg-blue-100 flex items-center justify-center gap-2 p-2 rounded-xl">
          <img
            className="sm:w-8 w-10"
            src="https://rukminim2.flixcart.com/fk-p-flap/58/44/image/7ab4040af860941d.png?q=60"
            alt=""
          />
          <img
            className="sm:w-10 w-12 hidden sm:block"
            src="https://rukminim2.flixcart.com/fk-p-flap/72/36/image/5a9ff48eef96b876.png?q=60"
            alt=""
          />
        </div>
        <div className=" w-38 h-12 bg-blue-100 flex items-center justify-center gap-2 p-2 rounded-xl">
          <img
            className="sm:w-8 w-10"
            src="https://rukminim2.flixcart.com/fk-p-flap/56/44/image/2545bc4517298b90.png?q=60"
            alt=""
          />
          <img
            className="sm:w-12 w-12 hidden sm:block"
            src="https://rukminim2.flixcart.com/fk-p-flap/96/36/image/29d70af2af1d6f47.png?q=60"
            alt=""
          />
        </div>
      </div>

      <div className=" h-20 flex sm:w-1/2 w-full items-center justify-center gap-2">
        <p className="flex gap-1 ">
          <i>
            <FaLocationDot className="text-black text-[14px] mt-1" />
          </i>
          <span className="text-black font-medium ">Location not set</span>
        </p>
        <div className="flex">
          <a
            className="flex gap-1 items-center text-blue-600 font-semibold"
            href=""
          >
            Select delivery location{" "}
            <i>
              <IoIosArrowBack className=" rotate-180" />
            </i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Header;
