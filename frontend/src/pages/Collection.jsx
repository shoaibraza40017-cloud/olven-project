import React, { useContext, useEffect, useState, useRef } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
import image1 from "../assets/video/one1.jpg";
import image2 from "../assets/video/two2.jpg";
import image3 from "../assets/video/four4.jpg"
// import image4 from "../assets/video/one4";

const Collection = () => {
  const [filterProducts, setFilterProducts] = useState([])
  const { products, search, showSearch } = useContext(ShopContext)
  const [showFilter, setShowFilter] = useState(false)
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relavant')
  const [organicNonorganic, setOrganicNonorganic] = useState([])
  const [topwearCategory, setTopwearCategory] = useState([])
  const [bottomwearCategory, setBottomwearCategory] = useState([])
  const [color, setColor] = useState([])
  const [heroIndex, setHeroIndex] = useState(0)
  const scrollContainerRef = useRef(null)

  // Hero images for carousel
  const heroImages = [
    { id: 1, url: image1, 
      title: "Summer Collection 2025", 
      subtitle: "Up to 40% off" 
    },

    { id: 2, 
      url: image2, 
      title: "Winter Essentials", 
      subtitle: "Cozy & Warm" 
    },

    { id: 3, 
      url: image3, 
      title: "Organic Cotton", 
      subtitle: "Sustainable Fashion" 
    }
  ]

  // Auto-scroll hero carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  // Close filter sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (showFilter && window.innerWidth < 768) {
        const sidebar = document.getElementById('mobile-filter-sidebar')
        const triggerBtn = document.getElementById('filter-trigger-btn')
        if (sidebar && !sidebar.contains(e.target) && triggerBtn && !triggerBtn.contains(e.target)) {
          setShowFilter(false)
        }
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [showFilter])

  // Prevent body scroll when filter sidebar is open on mobile
  useEffect(() => {
    if (showFilter && window.innerWidth < 768) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => { document.body.style.overflow = 'auto' }
  }, [showFilter])

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const togglesetOrganicNonorganic = (e) => {
    if (organicNonorganic.includes(e.target.value)) {
      setOrganicNonorganic(prev => prev.filter(item => item !== e.target.value))
    } else {
      setOrganicNonorganic(prev => [...prev, e.target.value])
    }
  }

  const togglesetTopwearCategory = (e) => {
    if (topwearCategory.includes(e.target.value)) {
      setTopwearCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setTopwearCategory(prev => [...prev, e.target.value])
    }
  }

  const togglesetBottomwearCategory = (e) => {
    if (bottomwearCategory.includes(e.target.value)) {
      setBottomwearCategory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setBottomwearCategory(prev => [...prev, e.target.value])
    }
  }

  const togglesetColor = (e) => {
    if (color.includes(e.target.value)) {
      setColor(prev => prev.filter(item => item !== e.target.value))
    } else {
      setColor(prev => [...prev, e.target.value])
    }
  }

  const clearAllFilters = () => {
    setCategory([])
    setSubCategory([])
    setOrganicNonorganic([])
    setTopwearCategory([])
    setBottomwearCategory([])
    setColor([])
    setSortType('relavant')
  }

  const applyFilter = () => {
    let productsCopy = products.filter(item => item.accessories === "Clothing")

    if (showSearch && search && search.trim() !== '') {
      const normalize = (str) => str.toLowerCase().replace(/[-_]/g, ' ').replace(/\s+/g, ' ').trim()
      const searchInput = normalize(search)
      const searchWords = searchInput.split(' ').map(word => word.endsWith('s') ? word.slice(0, -1) : word)

      productsCopy = productsCopy.filter((item) => {
        const searchableText = normalize([
          item.name, item.secondaryName, item.color, item.accessories,
          item.description, item.topwearCategory, item.bottomwearCategory,
          item.organicNonorganic, item.subCategory, item.category
        ].filter(Boolean).join(' '))

        const searchableWords = searchableText.split(' ').map(word => word.endsWith('s') ? word.slice(0, -1) : word)
        const isTShirt = searchableWords.includes('t') && searchableWords.includes('shirt')
        const isShirtOnly = searchableWords.includes('shirt') && !isTShirt

        if (searchWords.includes('shirt') && !searchWords.includes('t')) {
          if (!isShirtOnly) return false
        }
        return searchWords.every(word => searchableWords.includes(word))
      })
    }

    if (category.length > 0) {
      productsCopy = productsCopy.filter(item => category.includes(item.category))
    }
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory))
    }
    if (organicNonorganic.length > 0) {
      productsCopy = productsCopy.filter(item => organicNonorganic.includes(item.organicNonorganic))
    }
    if (topwearCategory.length > 0) {
      productsCopy = productsCopy.filter(item => topwearCategory.includes(item.topwearCategory))
    }
    if (bottomwearCategory.length > 0) {
      productsCopy = productsCopy.filter(item => bottomwearCategory.includes(item.bottomwearCategory))
    }
    if (color.length > 0) {
      productsCopy = productsCopy.filter(item => color.includes(item.color))
    }

    setFilterProducts(productsCopy)
  }

  const sortProduct = () => {
    let fpCopy = [...filterProducts]
    switch (sortType) {
      case 'low-high':
        fpCopy.sort((a, b) => (a.price - b.price))
        break
      case 'high-low':
        fpCopy.sort((a, b) => (b.price - a.price))
        break
      default:
        applyFilter()
        return
    }
    setFilterProducts(fpCopy)
  }

  useEffect(() => {
    applyFilter()
  }, [category, subCategory, organicNonorganic, topwearCategory, bottomwearCategory, color, search, showSearch, products])

  useEffect(() => {
    if (filterProducts.length > 0) {
      sortProduct()
    }
  }, [sortType])

  const activeFiltersCount = () => {
    return category.length + subCategory.length + organicNonorganic.length +
      topwearCategory.length + bottomwearCategory.length + color.length
  }

  // Smooth scroll left/right for hero
  const scrollHero = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  // Manual hero navigation
  const goToHero = (index) => {
    setHeroIndex(index)
    if (scrollContainerRef.current) {
      const itemWidth = scrollContainerRef.current.clientWidth
      scrollContainerRef.current.scrollTo({ left: index * itemWidth, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen mt-20 bg-gray-50">
      {/* HERO SECTION with Smooth Scroll Carousel */}
{/* HERO SECTION */}
<div className="relative w-full overflow-hidden bg-black mb-4 md:mb-6 h-[65vh] sm:h-[70vh]">

  <div
    ref={scrollContainerRef}
    className="flex h-full overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
  >
    {heroImages.map((img, idx) => (
      <div
        key={img.id}
        className="relative w-full h-full flex-shrink-0 snap-start"
      >
        {/* IMAGE */}
        <img
          src={img.url}
          alt={img.title}
          className="w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent flex items-center">
          <div className="px-4 sm:px-6 md:px-12 text-white max-w-[90%] sm:max-w-[70%]">

            <h2 className="text-xl sm:text-3xl md:text-5xl font-bold mb-2 leading-tight">
              {img.title}
            </h2>

            <p className="text-xs sm:text-sm md:text-lg opacity-90">
              {img.subtitle}
            </p>

          </div>
        </div>

        {/* Bottom Fade (premium look) */}
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/60 to-transparent" />
      </div>
    ))}
  </div>

  {/* NAVIGATION ARROWS */}
  <button
    onClick={() => scrollHero('left')}
    className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition hidden md:flex"
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
  </button>

  <button
    onClick={() => scrollHero('right')}
    className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition hidden md:flex"
  >
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  </button>

  {/* DOTS */}
  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
    {heroImages.map((_, idx) => (
      <button
        key={idx}
        onClick={() => goToHero(idx)}
        className={`h-2 rounded-full transition-all duration-300 ${
          heroIndex === idx ? 'w-6 bg-white' : 'w-2 bg-white/50'
        }`}
      />
    ))}
  </div>
</div>

      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pb-12">
        {/* Mobile Filter Trigger Button */}
        <div className="flex items-center justify-between gap-3 mb-5 md:hidden">
          <button
            id="filter-trigger-btn"
            onClick={() => setShowFilter(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-black text-white rounded-full text-sm font-medium shadow-md"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filters
            {activeFiltersCount() > 0 && (
              <span className="ml-1 bg-red-500 text-white text-xs rounded-full px-1.5 py-0.5">
                {activeFiltersCount()}
              </span>
            )}
          </button>
          
          <select
            onChange={(e) => setSortType(e.target.value)}
            value={sortType}
            className="border border-gray-300 text-sm rounded-full px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="relavant">Sort: Relevant</option>
            <option value="low-high">Sort: Low → High</option>
            <option value="high-low">Sort: High → Low</option>
          </select>
        </div>

        <div className="flex justify-center">
            <Title text1={"ALL"} text2={"COLLECTIONS"} />
          </div>

        {/* Desktop Layout */}
        <div className="hidden md:flex gap-8">
          {/* Desktop Filter Sidebar */}
          <div className="w-72 flex-shrink-0 bg-white rounded-xl shadow-sm p-5 h-fit sticky top-24">
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-bold text-lg">Filters</h3>
              {activeFiltersCount() > 0 && (
                <button onClick={clearAllFilters} className="text-xs text-gray-500 hover:text-black underline">
                  Clear ({activeFiltersCount()})
                </button>
              )}
            </div>

            {/* Color Filter */}
            <FilterSection title="Choose Color">
              <div className="grid grid-cols-2 gap-2">
                {['Red', 'Green', 'Pink', 'Yellow', 'Black', 'Silver', 'White', 'Golden', 'Blue'].map(c => (
                  <Checkbox key={c} value={c} checked={color.includes(c)} onChange={togglesetColor} label={c} />
                ))}
              </div>
            </FilterSection>

            {/* Organic/Non-organic */}
            <FilterSection title="Categories">
              <div className="mb-3">
                <p className="text-sm font-medium mb-2">Organic</p>
                {['OrganicCotton', 'BambooFabric', 'WoolSweaters'].map(o => (
                  <Checkbox key={o} value={o} checked={organicNonorganic.includes(o)} onChange={togglesetOrganicNonorganic} label={o} />
                ))}
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Non-Organic</p>
                {['Polyester', 'Nylon', 'Rayon'].map(n => (
                  <Checkbox key={n} value={n} checked={organicNonorganic.includes(n)} onChange={togglesetOrganicNonorganic} label={n} />
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Type">
              {['Topwear', 'Bottomwear', 'Winterwear'].map(t => (
                <Checkbox key={t} value={t} checked={subCategory.includes(t)} onChange={toggleSubCategory} label={t} />
              ))}
            </FilterSection>

            <FilterSection title="Type - Topwear">
              {['T-Shirt', 'Shirt', 'Polo', 'Denim'].map(t => (
                <Checkbox key={t} value={t} checked={topwearCategory.includes(t)} onChange={togglesetTopwearCategory} label={t} />
              ))}
            </FilterSection>

            <FilterSection title="Type - Bottomwear">
              {['Jeans', 'Trousers', 'Cargo', 'Staright'].map(b => (
                <Checkbox key={b} value={b} checked={bottomwearCategory.includes(b)} onChange={togglesetBottomwearCategory} label={b} />
              ))}
            </FilterSection>
          </div>

          {/* Desktop Products Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <Title text1={"ALL"} text2={"COLLECTIONS"} />
              <p className="text-sm text-gray-500">{filterProducts.length} products</p>
            </div>
            <ProductGrid products={filterProducts} clearFilters={clearAllFilters} />
          </div>
        </div>

        {/* Mobile Slide-out Filter Sidebar */}
        {showFilter && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowFilter(false)} />
            <div
              id="mobile-filter-sidebar"
              className="absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl overflow-y-auto animate-slide-in"
            >
              <div className="sticky top-0 bg-white border-b border-gray-100 p-4 flex justify-between items-center">
                <h3 className="font-bold text-lg">Filters</h3>
                <div className="flex gap-3">
                  {activeFiltersCount() > 0 && (
                    <button onClick={clearAllFilters} className="text-xs text-gray-500">Clear all</button>
                  )}
                  <button onClick={() => setShowFilter(false)} className="text-2xl leading-5">&times;</button>
                </div>
              </div>
              <div className="p-4 pb-24">
                <FilterSection title="Choose Color">
                  <div className="grid grid-cols-2 gap-2">
                    {['Red', 'Green', 'Pink', 'Yellow', 'Black', 'Silver', 'White', 'Golden', 'Blue'].map(c => (
                      <Checkbox key={c} value={c} checked={color.includes(c)} onChange={togglesetColor} label={c} />
                    ))}
                  </div>
                </FilterSection>
                <FilterSection title="Categories">
                  <div className="mb-3">
                    <p className="text-sm font-medium mb-2">Organic</p>
                    {['OrganicCotton', 'BambooFabric', 'WoolSweaters'].map(o => (
                      <Checkbox key={o} value={o} checked={organicNonorganic.includes(o)} onChange={togglesetOrganicNonorganic} label={o} />
                    ))}
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-2">Non-Organic</p>
                    {['Polyester', 'Nylon', 'Rayon'].map(n => (
                      <Checkbox key={n} value={n} checked={organicNonorganic.includes(n)} onChange={togglesetOrganicNonorganic} label={n} />
                    ))}
                  </div>
                </FilterSection>
                <FilterSection title="Type">
                  {['Topwear', 'Bottomwear', 'Winterwear'].map(t => (
                    <Checkbox key={t} value={t} checked={subCategory.includes(t)} onChange={toggleSubCategory} label={t} />
                  ))}
                </FilterSection>
                <FilterSection title="Type - Topwear">
                  {['T-Shirt', 'Shirt', 'Polo', 'Denim'].map(t => (
                    <Checkbox key={t} value={t} checked={topwearCategory.includes(t)} onChange={togglesetTopwearCategory} label={t} />
                  ))}
                </FilterSection>
                <FilterSection title="Type - Bottomwear">
                  {['Jeans', 'Trousers', 'Cargo', 'Staright'].map(b => (
                    <Checkbox key={b} value={b} checked={bottomwearCategory.includes(b)} onChange={togglesetBottomwearCategory} label={b} />
                  ))}
                </FilterSection>
              </div>
              <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4">
                <button
                  onClick={() => setShowFilter(false)}
                  className="w-full bg-black text-white py-3 rounded-full font-medium"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Products Grid (visible only on mobile) */}
        <div className="md:hidden mt-4">
          {activeFiltersCount() > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {[...category, ...subCategory, ...organicNonorganic, ...topwearCategory, ...bottomwearCategory, ...color].map((filter, idx) => (
                <span key={idx} className="bg-gray-100 text-xs px-2 py-1 rounded-full">✓ {filter}</span>
              ))}
            </div>
          )}
          <ProductGrid products={filterProducts} clearFilters={clearAllFilters} />
        </div>
      </div>
    </div>
  )
}

// Helper Components
const FilterSection = ({ title, children }) => (
  <div className="border-b border-gray-100 py-4 first:pt-0">
    <p className="font-medium text-gray-800 mb-3">{title}</p>
    <div className="space-y-2">{children}</div>
  </div>
)

const Checkbox = ({ value, checked, onChange, label }) => (
  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
    <input type="checkbox" className="w-4 h-4 rounded border-gray-300 focus:ring-black" value={value} onChange={onChange} checked={checked} />
    <span>{label}</span>
  </label>
)

const ProductGrid = ({ products, clearFilters }) => (
  <div className="grid grid-cols-2 gap-3 sm:gap-4">
    {products.map((item) => (
      <ProductItem
        key={item._id}
        id={item._id}
        image={item.image}
        name={item.name}
        price={item.price}
        discount={item.discount}
        oldPrice={item.oldPrice}
      />
    ))}
    {products.length === 0 && (
      <div className="col-span-full text-center py-12">
        <p className="text-gray-500">No products found</p>
        <button onClick={clearFilters} className="mt-4 text-sm text-white bg-black px-4 py-2 rounded-full">Clear filters</button>
      </div>
    )}
  </div>
)

// Add this to your global CSS or tailwind config for animation
const style = document.createElement('style')
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); }
    to { transform: translateX(0); }
  }
  .animate-slide-in {
    animation: slideIn 0.3s ease-out;
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
`
document.head.appendChild(style)

export default Collection