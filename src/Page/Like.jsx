import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { IoCloseSharp } from "react-icons/io5";
import { RiEmotionUnhappyLine } from "react-icons/ri";
const Like = () => {
      const { likeQuantity, removeLike, likeCart } = useContext(ShopContext)
      return (
            <section className=' w-full overflow-hidden py-14'>
                  <main className=' mt-12 container'>
                        <div className='flex justify-between items-center border-b-2 border-blue-300' data-aos='zoom-in' data-aos-delay='600'>
                              <h3 className='text-xl capitalize text-black font-bold'>products</h3>
                              <div className='flex items-center'>
                                    <h3 className='text-xl capitalize text-black font-bold'>save</h3>
                                    <span className=' mt-3 text-sm text-rose-500'>({likeQuantity})</span>
                              </div>
                              <h3 className='text-xl capitalize text-black font-bold'>remove</h3>
                        </div>
                        <div className=' mt-4'>
                              {
                                    likeCart.length > 0 ?
                                          (
                                                likeCart.map((item) => (
                                                      <div key={item.id} className='flex justify-between items-center border-b-2 border-blue-300 py-3'>
                                                            <div>
                                                                  <img src={item.img} alt="" className='w-12 h-12 cursor-pointer shadow hover:scale-95 duration-300 transition-all rounded-lg' />
                                                                  <h3 className='text-sm text-black capitalize'>{item.name}</h3>
                                                            </div>
                                                            <span className='text-sm text-green-500 capitalize'>save</span>
                                                            <IoCloseSharp onClick={() => removeLike(item.id)} size={18} className='text-red-500  cursor-pointer' />
                                                      </div>
                                                ))
                                          )
                                          :
                                          (
                                                <div className='flex justify-center items-center flex-col'>
                                                      <h3 className='text-3xl text-gray-300 capitalize opacity-25'>not founds</h3>
                                                      <RiEmotionUnhappyLine size={38} className='text-gray-300 opacity-25'/>
                                                </div>
                                          )
                              }
                        </div>
                  </main>
            </section>
      )
}

export default Like