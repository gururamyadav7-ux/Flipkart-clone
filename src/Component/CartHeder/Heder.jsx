import { LuShoppingCart } from "react-icons/lu";
import Footer from '../Footer/Footer'
import HeaderSecond from '../Header/HeaderSecond'

const Heder = () => {
  return (
    <div className='px-10'>
      <div className=' flex gap-3 items-center border-b-2 border-gray-300 '>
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
        <HeaderSecond />
      </div>
      <div className= ' -z-1 h-[55vh] relative bg-white flex items-center justify-center '>
        <img src="https://cdn-icons-png.flaticon.com/512/6664/6664427.png" className=" gift w-5 right-[46%] absolute top-20" alt="" />
        <img src="https://img.freepik.com/premium-photo/light-blue-book-cover-mockup-isolated-white-background_964444-24694.jpg" className=" gift2 w-8 absolute top-20" alt="" />
        <img src="https://m.media-amazon.com/images/I/41Kk4jwMqXL.jpg" className=" gift3 w-10 right-[47%]  absolute top-20 " alt="" />
        <i><LuShoppingCart className="text-gray-500" size={150} /></i>
      </div>
      <Footer />
    </div>
  )
}

export default Heder
