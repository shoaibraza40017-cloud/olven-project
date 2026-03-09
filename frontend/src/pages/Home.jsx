import React from 'react'
import Banner from '../components/Banner'
import CategoriesSection from '../components/CategoriesSection'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'

const Home = () => {
  return (
    <main className="min-h-screen bg-white">
      {/* Banner Section - Full width */}
      <section className="w-full mt-28">
        <Banner />
      </section>

      {/* Content Sections with proper padding */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Categories Section */}
        <section className="py-8 sm:py-12 md:py-16">
          <CategoriesSection />
        </section>

        {/* Latest Collection Section */}
        <section className="py-8 sm:py-12 md:py-16">
          <LatestCollection />
        </section>

        {/* Best Seller Section */}
        <section className="py-8 sm:py-12 md:py-16">
          <BestSeller />
        </section>
      </div>
    </main>
  )
}

export default Home