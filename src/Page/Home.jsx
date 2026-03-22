import React from 'react'
import Hero from '../Components/Hero'
import Featured from '../Components/Featured'
import Join from '../Components/Join'
import Explore from '../Components/Explore'
import PackagesList from '../Components/PackagesList'
import Images from '../Components/Images'

export default function Home(){
  return (
    <main>
      <Hero />
      <Featured />
      <Join />
      <Explore />
      <Images />
      <PackagesList />
    </main>
    // data-aos='fade-up' data-aos-delay=''
  )
}

