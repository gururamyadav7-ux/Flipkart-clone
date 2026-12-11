const Card = ({ img, rupy, name}) => {
  return (
    <div className="mt-4">
      <div>
        {" "}
        <img src={img} alt="" />
      </div>
      <p className=" text-[14px]">{name}</p>
      <p className=" font-bold text-black">{rupy}</p>
    </div>
  );
};

export default Card;
