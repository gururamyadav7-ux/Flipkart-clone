import FooterLeftCard from "./FooterLeftCard";
import FooterRightCard from "./FooterRightCard";

const Footer = () => {
  const IconImg = {
    url2: "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/sell-image-0489fc.svg",
    url3: "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/advertise-image-e4b62a.svg",
    url1: "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/gift-cards-image-6947a9.svg",
    url4: "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/help-centre-image-b9e23c.svg",
  };

  return (
    <>
      <div className=" bg-[#1c1e21] container p-10 mx-auto flex">
        <FooterLeftCard />
        <FooterRightCard />
      </div>
      <div className=" container mx-auto bg-[#1c1e21] flex flex-col sm:flex-row px-5 py-3 border-t border-blue-300 ">
        <div className="w-3/5 flex justify-between flex-wrap items-center">
          <a className="flex gap-2 text-white text-[14px]" href="">
            {" "}
            <img src={IconImg.url1} alt="" />
            <span>Become a Seller</span>
          </a>
          <a className="flex gap-2 text-white text-[14px]" href="">
            {" "}
            <img src={IconImg.url2} alt="" />
            <span>Adverties</span>
          </a>
          <a className="flex gap-2 text-white text-[14px]" href="">
            {" "}
            <img src={IconImg.url3} alt="" />
            <span>Gift cards</span>
          </a>
          <a className="flex gap-2 text-white text-[14px]" href="">
            {" "}
            <img src={IconImg.url4} alt="" />
            <span>Help center</span>
          </a>
          <a className="flex gap-2 items-center text-white text-[14px]" href="">
            {" "}
            <div className=" w-4 h-4 rounded-full p-1 flex items-center  justify-center border border-white text-[8px]">
              R
            </div>
            <span>2007-2026 Flipkart.com</span>
          </a>
        </div>
        <div className="w-full sm:w-[40%] sm:ml-10 flex items-center justify-end mt-5 sm:mt-0 w">
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/payment-method-69e7ec.svg "
            alt=""
          />
        </div>
      </div>
      <div className=" h-40 flex items-center justify-center">
        <a href="#"  className="px-20 py-2 bg-blue-800 hover:bg-blue-900 text-xl rounded-3xl text-white">
          Refresh
        </a>

        
      </div>
    </>
  );
};

export default Footer;
