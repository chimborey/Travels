import React, { useContext } from 'react'
import { RiCloseFill } from "react-icons/ri";
import { ShopContext } from '../Context/ShopContext';
import { RxPlus } from "react-icons/rx";
import { PiMinus } from "react-icons/pi";
const CartItems = ({ item }) => {
      console.log("item data:", item) 
      const { removeFormCart, increaseQuantity, decreaseQuantity, } = useContext(ShopContext)
      return (
            <section className=' flex justify-between items-center bg-white mb-3 mt-3 px-3 py-3 rounded-lg'>
                  {/* img */}
                  <div className=' flex flex-col items-center gap-1' data-aos='zoom-in' data-aos-delay='600'>
                        <img src={item.img} alt="" className='w-12 h-12 right-full shadow hover:scale-95 duration-300  rounded-lg transition-all cursor-pointer' />
                        <h3 className='text-md text-rose-500 animate-pulse capitalize'>{item.name}</h3>
                  </div>
                  {/* decrease / increase */}
                  <div className='flex items-center gap-2' data-aos='zoom-in' data-aos-delay='900'>
                        <PiMinus onClick={() => decreaseQuantity(item.id)} className='w-7 h-7 rounded-full flex justify-center py-2 px-2 items-center bg-gray-400 text-red-500 cursor-pointer' />
                        <button className='text-md text-black font-bold'>{item.amount}</button>
                        <RxPlus onClick={() => increaseQuantity(item.id)} className='w-7 h-7 rounded-full flex justify-center py-2 px-2 items-center bg-gray-400 text-red-500 cursor-pointer' />
                  </div>
                  {/* total */}
                  <div data-aos='zoom-in' data-aos-delay='1200'>
                        <span className='text-red-500 text-md font-bold'>$ {(parseFloat(item.price) * item.amount).toFixed(2)}</span>
                  </div>
                  {/* remove */}
                  <div data-aos='zoom-in' data-aos-delay='1500'>
                        <RiCloseFill onClick={() => removeFormCart(item.id)} className='text-rose-500 animate-pulse cursor-not-allowed' size={20} />
                  </div>
            </section>
      )
}

export default CartItems