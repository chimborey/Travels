import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../Context/ShopContext"
import { GoClock } from "react-icons/go";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

function SkeletonCard({ index }) {
      return (
            <div
                  className="w-full flex flex-col space-y-3 rounded-lg bg-slate-800 shadow overflow-hidden"
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
            >
                  <div className="w-full h-48 bg-slate-700 animate-pulse" />
                  <div className="mx-4 h-4 bg-slate-700 rounded animate-pulse" />
                  <div className="mx-8 h-4 bg-slate-700 rounded animate-pulse" />
                  <div className="flex items-center px-3 justify-between py-5">
                        <div className="w-12 h-4 bg-slate-700 rounded animate-pulse" />
                        <div className="w-12 h-4 bg-slate-700 rounded animate-pulse" />
                  </div>
            </div>
      )
}

export default function PackagesList() {
      const { addToCart, setSearch, filterSearch, addToLike, likeCart } = useContext(ShopContext);
      const [loading, setLoading] = useState(true)
      useEffect(() => {
            const timer = setTimeout(() => setLoading(false), 1500)
            return () => clearTimeout(timer)
      })
      return (
            <section className="w-full overflow-hidden py-14">
                  <main className=" mt-12 container">
                        {/* PackagesList */}
                        <div className="flex flex-col justify-center items-center">
                              <h3 className="text-2xl text-black capitalize" data-aos='fade-up' data-aos-delay='300'>our packages</h3>
                              <p className="text-sm text-gray" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Saepe aperiam voluptatibus neque magnam expedita dolorum accusamus, consequatur sed aliquam numquam ratione praesentium est omnis porro obcaecati illo non nihil, quod facilis reiciendis libero eius. Possimus explicabo animi, dolorum sint porro saepe aliquam nemo maiores nisi odit. Cum, tenetur maxime!</p>
                        </div>
                        <div data-aos='fade-up' data-aos-delay='900'>
                              <input
                                    type="text"
                                    placeholder="search..."
                                    onChange={(e) => setSearch(e.target.value)}
                                    className=" capitalize text-gray-400 bg-white w-full py-2 px-2 border-2 border-blue-200 mt-3 focus:outline-none" />
                        </div>
                        {/* grid */}
                        <div className=" grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-7">
                              {
                                    loading ? Array(8).fill(0).map((_, i) => <SkeletonCard key={i} i={i} />)
                                          :
                                          filterSearch.map((produts) => {
                                                const { id, name, date, pice, img, desc } = produts
                                                const isLike = likeCart.some((item) => item.id === id)
                                                return (
                                                      <div data-aos='fade-up' data-aos-delay='1200'>
                                                            <div key={id} className="w-full relative overflow-hidden rounded-lg hover:-translate-y-3 duration-300 transition-all bg-white cursor-pointer shadow">
                                                                  <img src={img} alt="" className="w-full h-48" />
                                                                  <div className="flex justify-between items-center px-3">
                                                                        <h3 className="text-md text-black capitalize">{name}</h3>
                                                                        <h5 className="text-green-500 text-md font-bold mt-2">$ {pice}</h5>
                                                                  </div>
                                                                  <p className="text-sm text-gray-400 px-3">{desc}</p>
                                                                  <div className="flex justify-between items-center px-3 mt-3 mb-7">
                                                                        <div className="flex items-center gap-2">
                                                                              <GoClock />
                                                                              <span className="text-sm text-gray-400">{date}</span>
                                                                        </div>
                                                                        <Link to={`/packages/${produts.id}`} onClick={() => addToCart(produts)} className="px-7 py-2 rounded-lg bg-black text-white">add to cart</Link>
                                                                  </div>
                                                                  <div className=" absolute top-2 right-3">
                                                                        <FaHeart onClick={() => addToLike(produts)} className={` capitalize text-2xl ${isLike ? 'text-red-500' : 'text-gray-300'}`} />
                                                                  </div>
                                                            </div>
                                                      </div>
                                                )
                                          })
                              }
                        </div>
                  </main>
            </section>
      )
}