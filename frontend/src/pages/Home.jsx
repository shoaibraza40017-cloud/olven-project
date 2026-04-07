import React from 'react'
import Banner from '../components/Banner'
import CategoriesSection from '../components/CategoriesSection'
import LatestCollection from '../components/LatestCollection'
import VideoCardSection from '../components/VideoCard';
import BestSeller from '../components/BestSeller';
import Review from '../components/Review';

const Home = () => {
  return (
    <main className="min-h-screen bg-white">

      {/* ✅ Hero Section (NO GAP ISSUE) */}
      {/* If navbar is fixed → use pt-[70px] instead */}
      <section className="w-full">
        <Banner />
      </section>


      <section className="sm:py-12 md:py-16">
          <CategoriesSection />
        </section>

      {/* Video Section */}
      <section className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8">
        <VideoCardSection />
      </section>

      {/* Content Sections */}
      <div className="max-w-9xl mx-auto sm:px-6 lg:px-8">

        {/* Latest Collection */}
        <section className="">
          <LatestCollection />
        </section>

        {/* Best Seller */}
        {/* <section className="sm:py-12 md:py-16">
          <BestSeller />
        </section> */}

        <section className="sm:py-12 md:py-16">
          <Review />
        </section>

      </div>
    </main>
  )
}

export default Home