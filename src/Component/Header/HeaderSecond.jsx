// icon 
import { IoIosHeartEmpty } from "react-icons/io";
import { CiShop } from "react-icons/ci";
import { CiGift } from "react-icons/ci";
import { IoNotificationsOutline } from "react-icons/io5";
import { FaHeadset } from "react-icons/fa6";
import { LuDownload } from "react-icons/lu";
import { FaAdversal } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import { FaRegUserCircle } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
// import { ImMenu4 } from "react-icons/im";
import { CiMenuKebab } from "react-icons/ci";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const HeaderSecond = () => {
  const navigate = useNavigate()
  const [loginDrop, setLoginDrop] = useState(false)
  const [moreDrop, setMoreDrop] = useState(false)
  const [FristRotet, setFristRotet] = useState("rotate-90")
  const [SecondRotet, setSecondtRotet] = useState("rotate-90")

  const [MobileMenu, setMobileMenu] = useState(false)

  return (
    <div className=" container h-15 flex items-center border-b-2 border-gray-200">
      <div className="w-full sm:w-[70%] h-[70%] rounded-xl  flex gap-3 items-center relative">
        <i className=" absolute ">
          <IoSearchOutline className="text-2xl text-gray-500 sm:ml-4 ml-2" />
        </i>
        <input
          className="w-[95%] h-full sm:pl-12 pl-8  overflow-hidden outline-0 placeholder:text-[14px]  sm:placeholder:text-[16px]  border-2 border-blue-500 rounded-xl"
          type="text"
          placeholder="Search for Product , Brands and More"
        />
      </div>
      <div className=" block sm:hidden">
        <i>
          <CiMenuKebab
            onClick={() => setMobileMenu(!MobileMenu)}
            className="text-2xl text-gray-700"
          />
        </i>
      </div>
      <div
        className={`flex fixed md:static ${MobileMenu ? "left-[0%] bg-white" : "-left-[100%]"} gap-5 w-1/2 md:w-auto h-screen md:h-full top-0  transition-all flex flex-col md:flex-row pt-10 md:pt-0 items-center justify-start lg:gap-4 pl-4 lg:w-[30%]`}
      >
        <div
          onMouseEnter={() => {
            setLoginDrop(true)
            setFristRotet("-rotate-90")
          }} onMouseLeave={() => {
            setLoginDrop(false)
            setFristRotet("rotate-90")
          }}
          className=" cursor-pointer relative flex items-center justify-center gap-2">
          <FaRegUserCircle className="text-gray-700 text-[18px]" />
          <p className="text-gray-700 text-[1rem]">Login</p>
          <i>
            <IoIosArrowBack className={` ${FristRotet} text-gray-700 hover:-rotate-90`} />
          </i>
          {loginDrop ? <div className=" w-70 border-2 text-gray-600 border-gray-300 font-medium h-[70vh] flex flex-col justify-between px-4 py-5 bg-white top-[100%] absolute sm:-left-40 left-0 z-10 lg:z-0 rounded-[8px]">
            <div className=" flex items-center justify-between px-4 pt-4 ">
              <a href="" className="text-black">
                New coustumer
              </a>
              <a href="" className=" text-blue-600 hover:text-blue-700 font-bold">
                Sing-up
              </a>
            </div>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><FaRegUserCircle size={20} /></i>
              <span>My Profile</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <img src="	https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/fkplus-f1a046.svg" alt="" />
              <span>Flipkart Plus Zone</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <img src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/orders-e444ac.svg" alt="" />
              <span>Oders</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><IoIosHeartEmpty size={25} /></i>
              <span>Wishlist</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><CiShop size={25} /></i>
              <span>Become a Seller</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><CiGift size={25} /></i>
              <span>Rewards</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><CiGift size={25} /></i>
              <span>Gift Cards</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><IoNotificationsOutline size={25} /></i>
              <span>Notification Preference</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><FaHeadset /></i>
              <span>24*7 Castomer Care</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><FaAdversal size={20} /></i>
              <span>Adverties</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><LuDownload size={20} /></i>
              <span>Download App</span>
            </p>
          </div> : ""}
        </div>
        <div
          onMouseEnter={() => {
            setMoreDrop(true)
            setSecondtRotet("-rotate-90")

          }} onMouseLeave={() => {
            setMoreDrop(false)
            setSecondtRotet("rotate-90")
          }}
          className=" relative cursor-pointer flex items-center justify-center gap-2">
          <p className="text-gray-700 text-[1rem]">More</p>
          <i>
            <IoIosArrowBack className={`${SecondRotet} text-gray-700`} />
          </i>
          {moreDrop ? <div className=" w-70 border-2 text-gray-600 border-gray-300 font-medium h-[30vh] flex flex-col justify-between px-4 py-5 bg-white top-[90%] absolute -left-10 rounded-[8px]">

            <p className=" p-1 rounded-[3px] text-black ">
              More
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><CiShop size={25} /></i>
              <span>Become a Seller</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><IoNotificationsOutline size={25} /></i>
              <span>Notification Setting</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><FaHeadset /></i>
              <span>24*7 Castomer Care</span>
            </p>
            <p className=" hover:bg-blue-300 p-1 flex items-center gap-2 rounded-[3px] ">
              <i><FaAdversal size={20} /></i>
              <span>Adverties</span>
            </p>
          </div> : ""}
        </div>
        <div onClick={() => navigate("/cart")} className="flex items-center cursor-pointer justify-center gap-2">
          <IoCartOutline className="text-gray-700 text-2xl" />
          <p className="text-gray-700 text-[1rem]">Cart</p>
        </div>
      </div>
    </div>
  );
};

export default HeaderSecond;
