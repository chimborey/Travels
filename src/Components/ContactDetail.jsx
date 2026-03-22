import React from 'react'
import { FaPhone } from 'react-icons/fa';
import { IoLocation } from "react-icons/io5";
import { MdOutlineMail } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
const ContactDetail = () => {
      return (
            <section className='flex flex-col items-start justify-start space-y-2'>
                  <div className='flex items-center gap-2 capitalize text-2xl font-bold font' data-aos = 'fade-up' data-aos-delay='300'>
                        <h3>contact</h3>
                        <h5 className='text-gray-400 underline'>detail</h5>
                  </div>
                  <p className="font text-sm text-gray-400" data-aos = 'fade-up' data-aos-delay='600'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Omnis animi, error, perferendis consequuntur molestiae dolorem, quae voluptatibus dolor enim vel accusantium deserunt itaque. Fugiat quaerat, consequuntur tempora repudiandae beatae pariatur ipsum ratione id incidunt. Velit magni non id distinctio.</p>
                  <div className='flex flex-col space-y-2' data-aos = 'fade-up' data-aos-delay='900'>
                        <span className='text-sm text-black capitalize'>location:</span>
                        <span className='flex gap-2 items-center'>
                              <IoLocation size={18} className='text-black' />
                              <p className='text-sm text-gray-400 capitalize'>123 shopper street, phnompenh city, pp1234567</p>
                        </span>
                  </div>
                  <div className='flex flex-col space-y-2' data-aos = 'fade-up' data-aos-delay='1200'>
                        <span className='text-sm text-black capitalize'>Email:</span>
                        <span className='flex gap-2 items-center'>
                              <MdOutlineMail size={18} className='text-black' />
                              <p className='text-sm text-gray-400 capitalize'>pp_shopper_angkor13_kh@gamil.com</p>
                        </span>
                  </div>
                  <div className='flex flex-col space-y-2' data-aos = 'fade-up' data-aos-delay='1500'>
                        <span className='text-sm text-black capitalize'>phone:</span>
                        <span className='flex gap-2 items-center'>
                              <FaPhone size={18} className='text-black' />
                              <p className='text-sm text-gray-400 capitalize'>885+ 128374029</p>
                        </span>
                  </div>
                  <div className='flex flex-col space-y-2' data-aos = 'fade-up' data-aos-delay='1800'>
                        <span className='text-sm text-black capitalize'>support:</span>
                        <span className='flex gap-2 items-center'>
                              <BiSupport size={18} className='text-black' />
                              <p className='text-sm text-gray-400 capitalize'>24/7 Supports is open</p>
                        </span>
                  </div>
            </section>
      )
}

export default ContactDetail