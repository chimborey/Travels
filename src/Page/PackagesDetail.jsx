import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { productData } from '../Data/data'
import { ShopContext } from '../Context/ShopContext'

function ProductDetailSkeleton() {
      return (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* image skeleton */}
                  <div className="w-full h-96 rounded-lg bg-slate-700 animate-pulse" />

                  <div className="flex flex-col space-y-4 justify-center">
                        {/* name skeleton */}
                        <div className="h-6 bg-slate-700 rounded animate-pulse w-3/4" />
                        {/* description skeleton */}
                        <div className="space-y-2">
                              <div className="h-4 bg-slate-700 rounded animate-pulse" />
                              <div className="h-4 bg-slate-700 rounded animate-pulse" />
                              <div className="h-4 bg-slate-700 rounded animate-pulse w-2/3" />
                        </div>
                        {/* price & rating skeleton */}
                        <div className="flex justify-between items-center">
                              <div className="h-5 w-16 bg-slate-700 rounded animate-pulse" />
                              <div className="h-5 w-16 bg-slate-700 rounded animate-pulse" />
                        </div>
                        {/* button skeleton */}
                        <div className="h-10 w-32 bg-slate-700 rounded animate-pulse" />
                        {/* subBook skeleton */}
                        <div className="flex justify-between items-center gap-2">
                              {Array(4).fill(0).map((_, i) => (
                                    <div key={i} className="w-44 h-36 rounded-lg bg-slate-700 animate-pulse" />
                              ))}
                        </div>
                  </div>
            </div>
      )
}

const PackagesDetail = () => {
      const { addToCart } = useContext(ShopContext)
      const { id } = useParams()
      const product = productData.find((item) => item.id === parseInt(id))
      const [loading, setLoading] = useState(true)
      useEffect(() => {
            setLoading(true)
            const timer = setTimeout(() => setLoading(false), 1000)
            return () => clearTimeout(timer)
      }, [])
      return (
            <section className='w-full overflow-hidden py-14'>
                  <main className=' mt-12 container'>
                        {
                              loading ?
                                    (
                                          <ProductDetailSkeleton />
                                    )
                                    :
                                    (
                                          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                                                <img src={product?.img} alt="" className='w-full h-96 rounded-lg shadow cursor-pointer hover:scale-95 duration-300 transition-all' />
                                                <div>
                                                      <h3 className='text-3xl text-black font-bold capitalize'>{product?.name}</h3>
                                                      <p className='text-sm text-gray-400'>{product?.desc}</p>
                                                      <div className='flex justify-between items-center mt-3'>
                                                            <button onClick={() => addToCart(product.id)} className="px-7 py-2 rounded-lg bg-black text-white">add to cart</button>
                                                            <h5 className='text-green-500 font-bold'>$ {product?.pice}</h5>
                                                      </div>
                                                </div>
                                          </div>
                                    )
                        }
                  </main>
            </section>
      )
}

export default PackagesDetail