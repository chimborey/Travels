import React, { useContext } from 'react'
import { IoTrashBinSharp } from "react-icons/io5";
import { ShopContext } from '../Context/ShopContext';
import { PiShoppingCartBold } from "react-icons/pi";
import CartItems from '../Components/CartItems';
const Cart = () => {
      const { cart, quantity, total, clearCart } = useContext(ShopContext)
      return (
            <section className='w-full overflow-hidden py-14'>
                  <main className=' mt-12 container'>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                              {/* cart-left */}
                              <div className=' flex flex-col'>
                                    <div className='flex justify-between items-center bg-white py-2 px-2 rounded-lg'>
                                          <h3 className=' capitalize text-black font-bold text-xl' data-aos='zoom-in' data-aos-delay='300'>products</h3>
                                          <h3 className=' capitalize text-rose-500 font-bold' data-aos='zoom-in' data-aos-delay='600'>items: {quantity}</h3>
                                          <h3 className=' capitalize text-black font-bold text-xl' data-aos='zoom-in' data-aos-delay='900'>total</h3>
                                          <IoTrashBinSharp size={29} onClick={clearCart} className='text-rose-600 animate-pulse cursor-not-allowed hover:scale-95 hover:opacity-65 duration-300 transition-all' data-aos='zoom-in' data-aos-delay='1200'/>
                                    </div>
                                    <div data-aos='zoom-in' data-aos-delay='1500'>
                                          {
                                                cart.length > 0 ?
                                                      (
                                                            cart.map((item) => <CartItems key={item} item={item} />)
                                                      )
                                                      :
                                                      (
                                                            <div className=' flex flex-col mt-5 justify-center items-center space-y-3'>
                                                                  <h3 className='text-3xl text-gray-300 capitalize opacity-25'>not founds</h3>
                                                                  <PiShoppingCartBold size={38} className='text-gray-300 opacity-25' />
                                                            </div>
                                                      )
                                          }
                                    </div>
                              </div>
                              {/* cart-right */}
                              <div className=' flex-col flex space-y-3 bg-white py-2 px-2 rounded-lg'>
                                    <div className=' flex justify-between items-center border-b-2 border-blue-200' data-aos='zoom-in' data-aos-delay='600'>
                                          <div className='flex items-center'>
                                                <h3 className='capitalize text-black font-bold text-xl'>order summary</h3>
                                                <span className=' mt-5 text-red-500'>({quantity})</span>
                                          </div>
                                          <h3 className='capitalize text-black font-bold text-xl'>Travel</h3>
                                    </div>

                                    <div className=' flex justify-between items-center' data-aos='zoom-in' data-aos-delay='900'>
                                          <h3 className='capitalize text-black font-bold text-xl'>shopping free:</h3>
                                          <span className='text-red-500 text-sm font-bold'>$ {isNaN(total) ? 0 : total}</span>
                                    </div>

                                    <div className=' flex justify-between items-center' data-aos='zoom-in' data-aos-delay='1200'>
                                          <h3 className='capitalize text-black font-bold text-xl'>delivery:</h3>
                                          <span className=' capitalize text-sm font-bold'> <mark className='text-red-500'>free</mark></span>
                                    </div>

                                    <div className=' flex justify-between items-center' data-aos='zoom-in' data-aos-delay='1500'>
                                          <h3 className='capitalize text-black font-bold text-xl'>total:</h3>
                                          <span className='text-red-500 text-sm font-bold'>$ {isNaN(total) ? 0 : total}</span>
                                    </div>

                                    <div className=' flex justify-between items-center' data-aos='zoom-in' data-aos-delay='1800'>
                                          <button className='w-full py-2 px-2 text-center capitalize bg-black rounded-lg text-white texm-xl font-bold hover:scale-95 hover:opacity-75 duration-300 transition-all'>procced to delivery</button>
                                    </div>
                              </div>
                        </div>
                  </main>
            </section>
      )
}

export default Cart