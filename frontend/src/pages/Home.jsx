import React from 'react'
import Banner from '../components/Banner'
import CategoriesSection from '../components/CategoriesSection'
import LatestCollection from '../components/LatestCollection'
import VideoCardSection from '../components/VideoCard';
import BestSeller from '../components/BestSeller'

const Home = () => {
  return (
    <main className="min-h-screen bg-white">

      {/* ✅ Hero Section (NO GAP ISSUE) */}
      {/* If navbar is fixed → use pt-[70px] instead */}
      <section className="w-full">
        <Banner />
      </section>

      {/* Video Section */}
      <section className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <VideoCardSection />
      </section>

      {/* Content Sections */}
      <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Categories */}
        {/* <section className="py-8 sm:py-12 md:py-16">
          <CategoriesSection />
        </section> */}

        {/* Latest Collection */}
        <section className="py-8 sm:py-12 md:py-16">
          <LatestCollection />
        </section>

        {/* Best Seller */}
        <section className="py-8 sm:py-12 md:py-16">
          <BestSeller />
        </section>

      </div>
    </main>
  )
}

export default Home