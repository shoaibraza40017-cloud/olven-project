import React from 'react'
import Banner from '../components/Banner'
import CategoriesSection from '../components/CategoriesSection'
import LatestCollection from '../components/LatestCollection'
import VideoCardSection from '../components/VideoCard';
import BestSeller from '../components/BestSeller';
import Review from '../components/Review';
import CollectionSection from '../components/CollectionSection';
import FindYourVibe from '../components/FindYourVibe';

const Home = () => {
  return (
    <main className="min-h-screen bg-white">
      <section className=" mt-20">
        <CategoriesSection />
      </section>

      <section className="w-full">
        <Banner />
      </section>

      <section className="max-w-8xl mx-auto px-3 py-4 sm:px-6 lg:px-8">
        <VideoCardSection />
      </section>

      <div className="max-w-9xl mx-auto sm:px-6 lg:px-8">

        <section className="">
          <LatestCollection />
        </section>

        <section className="sm:py-6 md:py-2">
          <FindYourVibe />
        </section>

        <section className="">
          <CollectionSection />
        </section>
        
        <section className="sm:py-6 md:py-2">
          <Review />
        </section>
      </div>
    </main>
  )
}

export default Home