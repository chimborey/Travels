import React, { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa'

const ScrollToUp = () => {
      const [scroll, setScroll] = useState(false)

      useEffect(() => {
            const handleScroll = () => {
                  if (window.scrollY > 300) setScroll(true)   // ✅ scrollY
                  if (window.scrollY < 300) setScroll(false)
            }
            window.addEventListener('scroll', handleScroll)

            return () => window.removeEventListener('scroll', handleScroll) // ✅ cleanup
      }, [])

      const ScrollToTop = () => {
            window.scrollTo({   // ✅ scrollTo
                  top: 0,
                  behavior: 'smooth'
            })
      }

      return (
            <section className='fixed bottom-4 animate-pulse right-2'>
                  {scroll && (
                        <button onClick={ScrollToTop} className='bg-rose-700 text-white rounded-full w-12 h-12 items-center flex justify-center focus:outline-none'>
                              <FaArrowUp />
                        </button>
                  )}
            </section>
      )
}

export default ScrollToUp