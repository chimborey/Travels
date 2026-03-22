import React from 'react'

const ContactGet = () => {
      return (
            <section className='flex flex-col justify-start items-start space-y-2'>
                  <div className='flex items-center gap-2 capitalize text-2xl font-bold font' data-aos='fade-up' data-aos-delay='300'>
                        <h3>get</h3>
                        <h5 className='text-gray-400 underline'>in touch</h5>
                  </div>
                  <p className="font text-sm text-gray-400" data-aos='fade-up' data-aos-delay='600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi, error, perferendis consequuntur molestiae dolorem, quae voluptatibus dolor enim vel accusantium deserunt itaque. Fugiat quaerat, consequuntur tempora repudiandae beatae pariatur ipsum ratione id incidunt. Velit magni non id distinctio.</p>
                  <form action="">
                        <div className=' flex justify-between items-center gap-2' data-aos = 'fade-up' data-aos-delay='900'>
                              <input type="text" name="" id="" placeholder='enter your name' className='w-[230px] border-gray-300 border-2 outline-none py-2 rounded-lg px-2 bg-white text-gray-400 text-sm font capitalize' />
                              <input type="text" name="" id="" placeholder='enter your email' className='w-[230px] border-gray-300 border-2 outline-none py-2 rounded-lg px-2 bg-white text-gray-400 text-sm font capitalize' />
                        </div>
                        <textarea data-aos = 'fade-up' data-aos-delay='1200' className='mt-3 w-full h-full px-2 outline-none border-gray-300 border-2 bg-white text-gray-400 rounded-lg'></textarea>
                        <div className=' mt-2' data-aos = 'fade-up' data-aos-delay='1500'>
                              <button className='px-7 py-2 text-sm font capitalize bg-black text-white hover:opacity-75 rounded-lg'>send messages</button>
                        </div>
                  </form>

            </section>
      )
}

export default ContactGet