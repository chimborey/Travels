import React, { useContext, useEffect, useState } from 'react'
import { GiJourney } from "react-icons/gi";
import { MdOutlineCloseFullscreen } from "react-icons/md";
import { CiMenuFries } from "react-icons/ci";
import { FaRegHeart } from "react-icons/fa";
import { FaBasketShopping } from "react-icons/fa6";
import { FaUserEdit } from "react-icons/fa";
// menu-icon
import { IoHome } from "react-icons/io5";
import { FcAbout } from "react-icons/fc";
import { BiWorld } from "react-icons/bi";
import { FaQuestion } from "react-icons/fa6";
import { IoIosContacts } from "react-icons/io";
import { Link, useLocation } from 'react-router-dom';
import { ShopContext } from '../Context/ShopContext';
export default function Navbar(){
      const {quantity, likeQuantity} = useContext(ShopContext)
      // menu
      const Menu = [
            {
                  id: 1,
                  name: 'home',
                  path: '/',
                  icon: <IoHome />
            },
            {
                  id: 2,
                  name: 'about',
                  path: '/about',
                  icon: <FcAbout />
            },
            {
                  id: 3,
                  name: 'packages',
                  path: '/packages',
                  icon: <BiWorld />
            },
            {
                  id: 4,
                  name: 'faq',
                  path: '/faq',
                  icon: <FaQuestion />
            },
            {
                  id: 5,
                  name: 'contact',
                  path: '/contact',
                  icon: <IoIosContacts />
            },

      ]
      // scrolled
      const [scrolled, setScrolled] = useState(false)
      useEffect(() => {
            const handlescrolled = () => {
                  setScrolled(scrollY > 50)
            }
            window.addEventListener('scroll', handlescrolled)
            return () => window.removeEventListener('scroll', handlescrolled)
      })
      // activeNav
      const location = useLocation()
      const activeNav = (path) => location.pathname === path;
      const classLink = (path) => ` flex items-center gap-2 capitalize h-14 text-md font-bold transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:rounded-full after:transition-all after:duration-300 ${activeNav(path) ? "text-amber-600 capitalize after:w-full after:bg-amber-500" : "text-black  capitalize hover:text-amber-600 after:w-0 hover:after:w-full hover:after:bg-amber-300"}`;
      // clickMenu
      const [clickMenu, setClickMenu] = useState(false)
      return (
            <section className={` w-full fixed top-0 left-0 z-50 shadow-md shadow-gray-400 backdrop-blur-3xl ${scrolled ? '' : ''}`}>
                  <nav className=' flex justify-between container items-center h-14' data-aos='fade-down' data-aos-delay = '600'>
                        {/* logo */}
                        <Link to={'/'} className='flex items-center gap-1'>
                              <h3 className=' text-3xl capitalize font-bold text-yellow-800'>travel</h3>
                              <GiJourney size={35} className='text-blue-900'/>
                        </Link>
                        {/* menu */}
                        <div className='flex gap-5 capitalize justify-between items-center'>
                              {
                                    Menu.map((link) => (
                                          <div className=' hidden lg:block'>
                                                <Link to={link.path} className={classLink(link.path)}>
                                                      <h3>{link.name}</h3>
                                                      <span>{link.icon}</span>
                                                </Link>
                                          </div>
                                    ))
                              }
                        </div>
                        {/* click menu */}
                        <div className=' flex items-center gap-3'>
                              {/* shopping */}
                              <Link to={'/cart'} className=' relative'>
                                    <FaBasketShopping size={30} className='text-black cursor-pointer hover:scale-95'/>
                                    <span className=' absolute -top-2 text-2xl -right-3 text-red-500'>{quantity}</span>
                              </Link>
                              {/* heart */}
                              <Link to={'/like'} className=' relative'>
                                    <FaRegHeart size={30} className='text-black cursor-pointer hover:scale-95'/>
                                    <span className=' absolute -top-2 text-2xl -right-3 text-red-500'>{likeQuantity}</span>
                              </Link>
                              {/* login */}
                              <button className='flex items-center gap-2 px-5 py-2 rounded-full bg-black'>
                                    <button className='text-white capitalize text-md'>login</button>
                                    <FaUserEdit size={18} className='text-white'/>
                              </button>
                              {/* menu */}
                              <button className=' sm:block lg:hidden'>
                                    {
                                          clickMenu ?
                                                <MdOutlineCloseFullscreen size={30} className='text-black cursor-pointer hover:scale-95' onClick={() => setClickMenu(!clickMenu)} />
                                                :
                                                <CiMenuFries size={30} className='text-black cursor-pointer hover:scale-95' onClick={() => setClickMenu(!clickMenu)} />
                                    }
                              </button>
                        </div>
                  </nav>
                  {/* click menu */}
                  <div className={` w-full absolute lg:hidden top-14 py-14 shadow bg-slate-400 shadow-gray-300 backdrop-blur-3xl transition-all duration-300 ${clickMenu ? 'translate-x-0' : '-translate-x-full'}`}>
                        <div className=' flex justify-center items-center flex-col space-y-5'>
                              {
                                    Menu.map((link) => (

                                          <Link to={link.path} className={classLink(link.path)}>
                                                <h3>{link.name}</h3>
                                                <span>{link.icon}</span>
                                          </Link>

                                    ))
                              }
                        </div>
                  </div>
            </section>
      )
}

