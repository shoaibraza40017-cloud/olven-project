import React from 'react'
import Banner from '../components/Banner'
import CategoriesSection from '../components/CategoriesSection'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'

const Home = () => {
  return (
    // Navbar height ≈ 72px
    <div className="pt-[72px]">
      <Banner />
      <CategoriesSection />
      <LatestCollection />
      <BestSeller />
    </div>
  )
}

export default Home