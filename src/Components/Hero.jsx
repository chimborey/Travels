import { FaLocationArrow } from 'react-icons/fa'
import H1 from '../assets/h1.jpg'

import { BiWorld } from "react-icons/bi";
import { GiFoodTruck } from "react-icons/gi";
import { LiaHotelSolid } from "react-icons/lia";
import { RiShoppingBagFill } from "react-icons/ri";

export default function Hero() {
      const heroData = [
            {
                  id:1,
                  icon: <BiWorld />,
                  name: 'places'
            },
            {
                  id:2,
                  icon: <GiFoodTruck />,
                  name: 'restaurant'
            },
            {
                  id:3,
                  icon: <LiaHotelSolid />,
                  name: 'hotels'
            },
            {
                  id:4,
                  icon: <RiShoppingBagFill />,
                  name: 'shopping'
            },
      ]
      return (
            <section className="w-full h-[93vh] py-14 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url(${H1})` }}>
                  <main className=' mt-12 container'>
                        {/* hero */}
                        <div className=' flex flex-col items-start justify-center space-y-5'>
                              <h3 className='text-4xl font-bold text-white capitalize' data-aos='fade-up' data-aos-delay='300'>explore the world <br /> with us</h3>
                              <p className="text-sm text-white" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti tempore repellendus ipsa sint quisquam pariatur assumenda aperiam est et non asperiores, soluta beatae, ipsum praesentium voluptatem aspernatur distinctio nam facilis. Assumenda quae quaerat perferendis, in nostrum quis obcaecati asperiores, culpa officiis dignissimos totam sint quia nesciunt minus, iusto ipsa.</p>
                              <div data-aos='fade-up' data-aos-delay='900'>
                                    <div className=' px-5 py-2 rounded-full hover:scale-95 duration-300 transition-all hover:opacity-75 bg-white flex items-center gap-1'>
                                          <FaLocationArrow />
                                          <button className=' capitalize text-sm text-black'>travel plan</button>
                                    </div>
                              </div>
                              <h3 className='text-white capitalize text-md' data-aos='fade-up' data-aos-delay='1200'>explore the key points.</h3>
                              <div className=' grid grid-cols-2 md:grid-cols-4 gap-3' data-aos='fade-up' data-aos-delay='1500'>
                                    {
                                          heroData.map((hero) => {
                                                const {id, name, icon} = hero
                                                return(
                                                      <div key={id} className='w-full bg-white capitalize py-2 px-5 hover:scale-95 duration-300 transition-all hover:opacity-75 rounded-lg text-center justify-center flex items-center'>
                                                            <button>{icon}</button>
                                                            <button className=' capitalize'>{name}</button>
                                                      </div>
                                                )
                                          })
                                    }
                              </div>
                        </div>
                  </main>
            </section>
      )
}