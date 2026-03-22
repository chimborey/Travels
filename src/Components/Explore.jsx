import E1 from '../assets/e1.webp'
import E2 from '../assets/e2.jpg'

import { GoCheckCircle } from "react-icons/go";

export default function Explore() {
      const join = [
            {
                  id: 1,
                  name: 'comtertable',
                  icon: <GoCheckCircle />
            },
            {
                  id: 2,
                  name: 'travel guide',
                  icon: <GoCheckCircle />
            },
            {
                  id: 3,
                  name: 'luxunics hotal',
                  icon: <GoCheckCircle />
            },
            {
                  id: 4,
                  name: 'popular_description',
                  icon: <GoCheckCircle />
            },
      ]
      return (
            <section className="w-full overflow-hidden py-14 bg-slate-200">
                  <main className=" mt-12 container">
                        {/* join */}
                        <article className=" grid grid-cols-1 md:grid-cols-2 gap-6 mt-5">
                              {/* join-left */}
                              <div className=" flex flex-col md:flex-row gap-4" data-aos='fade-up' data-aos-delay='300'>
                                    <img src={E1} alt="" className='w-full  md:w-[230px] h-[400px] cursor-pointer rounded-lg hover:scale-95 duration-300 transition-all shadow' />
                                    <img src={E2} alt="" className='w-full md:w-[230px] h-[400px] cursor-pointer rounded-lg md:mt-12 hover:scale-95 duration-300 transition-all shadow' />
                              </div>
                              {/* join-right */}
                              <div className='flex flex-col items-start space-y-4'>
                                    <h3 className='text-4xl text-white font-bold capitalize' data-aos='fade-up' data-aos-delay='600'>explore the wonders <br /> of the world</h3>
                                    <p className="text-sm text-gray-500" data-aos='fade-up' data-aos-delay='900'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Error laborum doloribus deleniti in aperiam beatae laboriosam perspiciatis. Aperiam tenetur blanditiis sit saepe perferendis veniam. Eveniet sed rem accusamus, quam earum, temporibus consequatur beatae quibusdam neque ipsam et harum reiciendis mollitia blanditiis odit eligendi laborum ea ipsum at, nemo sit.</p>
                                    <p className="text-sm text-gray-500" data-aos='fade-up' data-aos-delay='1200'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed recusandae id quia accusamus reprehenderit voluptas deserunt veritatis alias fugiat hic officiis dolore repudiandae, sequi, ipsum facere iusto veniam sit?</p>
                                    <div className=' grid grid-cols-2 md:grid-cols-3 gap-3' data-aos='fade-up' data-aos-delay='1500'>
                                          {
                                                join.map((item) => {
                                                      const { id, name, icon } = item
                                                      return (
                                                            <button key={id} className='flex gap-1 items-center capitalize'>
                                                                  <span className='text-green-600 text-sm'>{icon}</span>
                                                                  <h5>{name}</h5>
                                                            </button>
                                                      )
                                                })
                                          }
                                    </div>
                              </div>

                        </article>
                  </main>
            </section>
      )
}