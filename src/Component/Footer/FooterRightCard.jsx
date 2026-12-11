const FooterRightCard = () => {
  const imgDital = {
    url1: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjUiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNSAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyLjkzMzEgMjFDMTcuOTAzNyAyMSAyMS45MzMxIDE2Ljk3MDYgMjEuOTMzMSAxMkMyMS45MzMxIDcuMDI5NDQgMTcuOTAzNyAzIDEyLjkzMzEgM0M3Ljk2MjU0IDMgMy45MzMxMSA3LjAyOTQ0IDMuOTMzMTEgMTJDMy45MzMxMSAxNi45NzA2IDcuOTYyNTQgMjEgMTIuOTMzMSAyMVoiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPHBhdGggZD0iTTE2LjY4MzEgOC4yNUgxNS4xODMxQzE0LjU4NjQgOC4yNSAxNC4wMTQxIDguNDg3MDUgMTMuNTkyMSA4LjkwOTAxQzEzLjE3MDIgOS4zMzA5NyAxMi45MzMxIDkuOTAzMjYgMTIuOTMzMSAxMC41VjIxIiBzdHJva2U9IndoaXRlIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+CjxwYXRoIGQ9Ik05LjkzMzExIDEzLjVIMTUuOTMzMSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIvPgo8L3N2Zz4K",

    url2: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGcgY2xpcC1wYXRoPSJ1cmwoI2NsaXAwXzE4M18yMCkiPgo8cGF0aCBkPSJNMTMuNTQzNiAxMC42MTc5TDIwLjA5NzEgM0gxOC41NDQxTDEyLjg1MzcgOS42MTQ0OEw4LjMwODg3IDNIMy4wNjY4OUw5LjkzOTY0IDEzLjAwMjNMMy4wNjY4OSAyMC45OTA4SDQuNjE5OTRMMTAuNjI5MSAxNC4wMDU2TDE1LjQyODggMjAuOTkwOEgyMC42NzA4TDEzLjU0MzIgMTAuNjE3OUgxMy41NDM2Wk0xMS40MTY1IDEzLjA5MDRMMTAuNzIwMiAxMi4wOTQ0TDUuMTc5NTMgNC4xNjkxMUg3LjU2NDkxTDEyLjAzNjMgMTAuNTY1MUwxMi43MzI2IDExLjU2MTFMMTguNTQ0OCAxOS44NzQ4SDE2LjE1OTVMMTEuNDE2NSAxMy4wOTA4VjEzLjA5MDRaIiBmaWxsPSJ3aGl0ZSIvPgo8L2c+CjxkZWZzPgo8Y2xpcFBhdGggaWQ9ImNsaXAwXzE4M18yMCI+CjxyZWN0IHg9IjMuMDY2ODkiIHk9IjMiIHdpZHRoPSIxNy42MDM5IiBoZWlnaHQ9IjE4IiByeD0iMC4yIiBmaWxsPSJ3aGl0ZSIvPgo8L2NsaXBQYXRoPgo8L2RlZnM+Cjwvc3ZnPgo=",

    url3: "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/YoutubeLogo-958b78.svg",

    url4: "https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/InstagramLogo-854a2c.svg",
  };
  return (
    <>
      <div className="flex ml-4 flex-col sm:flex-row gap-4 w-[60%] justify-between border-l border-blue-300 pl-10">
        <div className="text-left">
          <h6 className="text-[16px] mb-2 text-gray-500">Mail Us:</h6>
          <p className="text-[14px] text-white block">
            Flipkart Internet Privet Limited,
          </p>
          <p className="text-[14px] text-white block">
            Buildings Alyssa, Begonia & <br /> Clove Embassy Tech Village,
          </p>
          <p className="text-[14px] text-white block">
            Outer Ring Road, Devarabeesanahalli Village,
          </p>
          <p className="text-[14px] text-white block">Bengaluru, 560103,</p>
          <p className="text-[14px] text-white block">Kanataka, India</p>

          <div className="mt-2">
            <h6 className=" sm:text-[16px] mb-2 text-gray-500">Social</h6>
            <div className="flex gap-5 mt-2">
              <a href="">
                <img src={imgDital.url1} alt="" />
              </a>
              <a href="">
                <img src={imgDital.url2} alt="" />
              </a>
              <a href="">
                <img src={imgDital.url3} alt="" />
              </a>
              <a href="">
                {" "}
                <img className="w-[1.2rem]" src={imgDital.url4} alt="" />
              </a>
            </div>
          </div>
        </div>
        <div className="text-left">
          <h6 className="text-[16px] mb-2 text-gray-500">
            Registered Office Address:
          </h6>
          <p className="text-[14px] text-white block" href="#">
            Flipkart Internet Private limited,
          </p>
          <p className="text-[14px] text-white block" href="#">
            Buildings Alyssa, Begonia & <br /> Clove Embassy Tech Villge,
          </p>
          <p className="text-[14px] text-white block" href="#">
            Outer Ring Road, Devarabeesanahalli Village,
          </p>
          <p className="text-[14px] text-white block" href="#">
            Bengaluru, 560103,
          </p>
          <p className="text-[14px] text-white block" href="#">
            Karnataka, India
          </p>
          <p className="text-[14px] text-white block" href="#">
            CIN:U51109KA2012PTC066107
          </p>
          <p className="text-[14px] text-white block" href="#">
            Telephone:{" "}
            <a className="text-blue-500" href="">
              {" "}
              044-456147700
            </a>{" "}
            /{" "}
            <a className="text-blue-500" href="">
              044-67415800
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default FooterRightCard;
