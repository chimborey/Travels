import F1 from '../assets/f1_phnompenh.jpg'
import F2 from '../assets/f2_paris.jpg'
import F3 from '../assets/f3_australia.webp'
import F4 from '../assets/f4_germany.avif'



export default function Featured() {
      const featured = [
            {
                  id: 1,
                  img: F1,
                  name: 'phnom penh',
                  span: '5 places'
            },
            {
                  id: 2,
                  img: F2,
                  name: 'paris',
                  span: '3 places'
            },
            {
                  id: 3,
                  img: F3,
                  name: 'australia',
                  span: '2 places'
            },
            {
                  id: 4,
                  img: F4,
                  name: 'germany',
                  span: '4 places'
            },
      ]
      return (
            <section className=" w-full overflow-hidden py-14">
                  <main className=" mt-12 container">
                        {/* Featured */}
                        <div className=" flex justify-center items-center flex-col">
                              <h3 className="text-2xl text-black capitalize" data-aos='fade-up' data-aos-delay='300'>Featured destoantions</h3>
                              <p className="text-gray-500 text-sm" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam possimus minima esse dolore facilis veritatis, dolorum tempore sunt doloremque, porro quidem reiciendis fugit unde nulla eveniet ex assumenda omnis nam, quos praesentium. Aperiam molestiae expedita veniam numquam eveniet odit, vel quam obcaecati tempora voluptate voluptatem voluptates eum error. Ducimus labore neque vitae numquam fuga quam dolorem et. Id praesentium doloribus soluta saepe consequatur ab quis reprehenderit est, error harum?</p>
                        </div>
                        {/* Featured-grid */}
                        <div className=" grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-7">
                              {
                                    featured.map((item) => {
                                          const { id, name, img, span } = item
                                          return (
                                                <div data-aos='fade-up' data-aos-delay='900'>
                                                      <div key={id} className=' w-full overflow-hidden rounded-lg hover:-translate-y-6 duration-300 transition-all shadow cursor-pointer'>
                                                            <img src={img} alt="" className='w-full h-48 hover:scale-110 duration-300 transition-all' />
                                                            <div className=' mt-3  mb-3'>
                                                                  <h3 className='text-sm capitalize px-2'>{name}</h3>
                                                                  <span className='text-sm text-gray-400 px-2'>{span}</span>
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