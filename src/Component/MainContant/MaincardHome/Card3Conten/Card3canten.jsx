import Card from "./Card";

const Card3canten = () => {
  const imgCard = {
    url1: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/n/s/u/tws8-v5-4-upto-60hr-playtime-enc-dual-paring-fast-charging-heavy-original-imahh9a9racmzzby.jpeg?q=70",
    url2: "https://rukminim2.flixcart.com/image/612/612/xif0q/headphone/z/l/b/rma-2306-realme-original-imahe6hbzzzgkanp.jpeg?q=70",
    url3: "https://rukminim2.flixcart.com/image/1358/1358/xif0q/smartwatch/y/x/k/-original-imahauh2kdc4gpza.jpeg?q=90",
    url4: "https://rukminim2.flixcart.com/image/1358/1358/xif0q/smartwatch/u/s/x/-original-imah8xtnpkkxpew5.jpeg?q=90",
    url5: "https://rukminim1.flixcart.com/image/1358/1358/xif0q/watch/u/l/e/1-abx8300-gd-bk-abrexo-men-original-imahhqteehvk3mbr.jpeg?q=90",
    url6: "https://rukminim1.flixcart.com/image/1358/1358/xif0q/watch/x/b/t/1-rswa14-roxto-men-original-imahhnf2ggrzm6yz.jpeg?q=90",
  };

  return (
    <div className="w-full p-4 rounded-2xl bg-gray-200 ">
      <p>In demand</p>
      <div className=" grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 bg-white p-4 rounded-xl mt-4  w-full pt-2">
        <Card img={imgCard.url1} name="Boat burd" rupy="Min 50% Off" />
        <Card img={imgCard.url2} name="Realme burd " rupy="Min 30% Off" />
        <Card img={imgCard.url3} name="royal watch " rupy="Min 50% Off" />
        <Card img={imgCard.url4} name="Cool Collections" rupy="Min 870% Off" />
        <Card
          img={imgCard.url5}
          name="Fire-Boltt Hurricane"
          rupy="Min 50% Off"
        />
        <Card
          img={imgCard.url6}
          name="Fire-Boltt Hurricane"
          rupy="Min 630% Off"
        />
      </div>
    </div>
  );
};

export default Card3canten;
