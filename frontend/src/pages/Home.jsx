import React from 'react'
import Banner from '../components/Banner'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import CategoriesSection from '../components/CategoriesSection'

const Home = () => {
  return (
    <div className='pt-20'>
      <Banner/>
      <CategoriesSection/>
      <LatestCollection/>
      <BestSeller/>
    </div>
  )
}

export default Home