import Card2 from "./MaincardHome/Card3Conten/Card2";
import Card3canten from "./MaincardHome/Card3Conten/Card3canten";
import CardBanner from "./MaincardHome/CardBanner";
import ScrollCard from "./ScrolBanner/ScrollCard";

const MainContent = () => {
  return (
    <div className="w-full flex flex-col gap-4 ">
      <CardBanner img="https://rukminim2.flixcart.com/fk-p-flap/1600/360/image/b6ca49e062fb6d34.jpg?q=80" />
      <ScrollCard />
      <CardBanner img="https://rukminim2.flixcart.com/fk-p-flap/1570/520/image/4faf2ab3c47b58fb.png?q=80" />
      <Card3canten />
      <Card3canten />
      <Card3canten />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-10 p-2">
        <Card2 />
      </div>
    </div>
  );
};

export default MainContent;
