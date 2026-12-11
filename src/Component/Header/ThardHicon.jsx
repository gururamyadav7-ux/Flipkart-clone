const ThardHicon = (props) => {
    
  return (
    <>
    <div className=" flex items-center flex-col w-40">
      <img src={props.img} alt="" />
      <p className=" text-[14px] w-24 text-center">{props.name}</p>
    </div>
    </>
  );
};

export default ThardHicon;
