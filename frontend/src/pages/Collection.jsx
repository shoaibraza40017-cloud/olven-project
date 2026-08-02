import React, { useContext, useEffect, useState, useRef } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
import image1 from "../assets/video/one1.jpg"
import image2 from "../assets/video/two2.jpg"
import image3 from "../assets/video/four4.jpg"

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

  const heroImages = [
    { id: 1, url: image1, title: "Summer Collection 2025", subtitle: "Up to 40% off" },
    { id: 2, url: image2, title: "Winter Essentials", subtitle: "Cozy & Warm" },
    { id: 3, url: image3, title: "Organic Cotton", subtitle: "Sustainable Fashion" }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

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

  // Chip list for the "active filters" row — each entry knows how to remove itself
  const activeFilterChips = () => ([
    ...category.map(v => ({ value: v, remove: () => setCategory(prev => prev.filter(i => i !== v)) })),
    ...subCategory.map(v => ({ value: v, remove: () => setSubCategory(prev => prev.filter(i => i !== v)) })),
    ...organicNonorganic.map(v => ({ value: v, remove: () => setOrganicNonorganic(prev => prev.filter(i => i !== v)) })),
    ...topwearCategory.map(v => ({ value: v, remove: () => setTopwearCategory(prev => prev.filter(i => i !== v)) })),
    ...bottomwearCategory.map(v => ({ value: v, remove: () => setBottomwearCategory(prev => prev.filter(i => i !== v)) })),
    ...color.map(v => ({ value: v, remove: () => setColor(prev => prev.filter(i => i !== v)) })),
  ])

  const scrollHero = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' })
    }
  }

  const goToHero = (index) => {
    setHeroIndex(index)
    if (scrollContainerRef.current) {
      const itemWidth = scrollContainerRef.current.clientWidth
      scrollContainerRef.current.scrollTo({ left: index * itemWidth, behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen mt-20 bg-[#FAF9F6]">

      {/* HERO */}
      <div className="relative w-full overflow-hidden bg-black mb-0 h-[55vh] sm:h-[70vh]">
        <div
          ref={scrollContainerRef}
          className="flex h-full overflow-x-auto scroll-smooth snap-x snap-mandatory scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {heroImages.map((img) => (
            <div key={img.id} className="relative w-full h-full flex-shrink-0 snap-start">
              <img src={img.url} alt={img.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent flex items-center">
                <div className="px-5 sm:px-8 md:px-14 text-white max-w-[90%] sm:max-w-[70%]">
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.25em] text-white/70 mb-3">New Arrivals</p>
                  <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold uppercase tracking-tight mb-3 leading-[0.95]">{img.title}</h2>
                  <p className="text-xs sm:text-sm md:text-base text-white/85">{img.subtitle}</p>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/60 to-transparent" />
            </div>
          ))}
        </div>

        <button
          onClick={() => scrollHero('left')}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2.5 shadow-lg transition hidden md:flex"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={() => scrollHero('right')}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2.5 shadow-lg transition hidden md:flex"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToHero(idx)}
              className={`h-1.5 rounded-full transition-all duration-300 ${heroIndex === idx ? 'w-7 bg-white' : 'w-1.5 bg-white/50'}`}
            />
          ))}
        </div>
      </div>

      {/* BREADCRUMB */}
      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] border-b border-[#E4E1D9] bg-[#FAF9F6]">
        <div className="flex items-center gap-2 py-3 text-[11px] uppercase tracking-[0.12em] text-[#8A8880]">
          <span className="hover:text-[#15151A] cursor-pointer transition-colors">Home</span>
          <span>/</span>
          <span className="text-[#15151A] font-medium">All Collections</span>
        </div>
      </div>

      {/* STICKY TOOLBAR */}
      <div className="sticky top-0 z-30 bg-[#FAF9F6]/95 backdrop-blur border-b border-[#E4E1D9]">
        <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] py-3.5 flex items-center justify-between gap-3">
          <button
            id="filter-trigger-btn"
            onClick={() => setShowFilter(true)}
            className="flex items-center gap-2 px-4 py-2 border border-[#15151A] rounded-full text-xs uppercase tracking-[0.1em] font-medium md:hidden"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filter
            {activeFiltersCount() > 0 && (
              <span className="bg-[#2A4CFF] text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {activeFiltersCount()}
              </span>
            )}
          </button>

          <p className="hidden md:block text-xs uppercase tracking-[0.12em] text-[#8A8880]">
            {filterProducts.length} {filterProducts.length === 1 ? 'Product' : 'Products'}
          </p>

          <div className="relative ml-auto">
            <select
              onChange={(e) => setSortType(e.target.value)}
              value={sortType}
              className="appearance-none border border-[#E4E1D9] text-xs uppercase tracking-[0.08em] rounded-full pl-4 pr-9 py-2 bg-white focus:outline-none focus:border-[#15151A] cursor-pointer"
            >
              <option value="relavant">Sort: Featured</option>
              <option value="low-high">Sort: Price ↑</option>
              <option value="high-low">Sort: Price ↓</option>
            </select>
            <svg className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>

        {activeFiltersCount() > 0 && (
          <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pb-3.5 flex flex-wrap items-center gap-2">
            {activeFilterChips().map((chip, idx) => (
              <button
                key={idx}
                onClick={chip.remove}
                className="flex items-center gap-1.5 bg-white border border-[#E4E1D9] hover:border-[#15151A] text-[11px] uppercase tracking-[0.06em] px-3 py-1.5 rounded-full transition-colors"
              >
                {chip.value}
                <span className="text-[#8A8880]">&times;</span>
              </button>
            ))}
            <button
              onClick={clearAllFilters}
              className="text-[11px] uppercase tracking-[0.08em] text-[#2A4CFF] font-medium px-2 py-1.5"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[8vw] pb-16 pt-6">

        {/* DESKTOP LAYOUT */}
        <div className="hidden md:flex gap-10">
          <div className="w-64 flex-shrink-0">
            <h3 className="text-xs uppercase tracking-[0.14em] font-semibold text-[#15151A] mb-4 pb-3 border-b border-[#E4E1D9]">
              Refine
            </h3>

            <FilterAccordion title="Color" defaultOpen count={color.length}>
              <div className="grid grid-cols-2 gap-2.5">
                {['Red', 'Green', 'Pink', 'Yellow', 'Black', 'Silver', 'White', 'Golden', 'Blue'].map(c => (
                  <Checkbox key={c} value={c} checked={color.includes(c)} onChange={togglesetColor} label={c} />
                ))}
              </div>
            </FilterAccordion>

            <FilterAccordion title="Material" count={organicNonorganic.length}>
              <div className="mb-4">
                <p className="text-[10px] uppercase tracking-[0.1em] text-[#8A8880] mb-2">Organic</p>
                <div className="space-y-2">
                  {['OrganicCotton', 'BambooFabric', 'WoolSweaters'].map(o => (
                    <Checkbox key={o} value={o} checked={organicNonorganic.includes(o)} onChange={togglesetOrganicNonorganic} label={o} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.1em] text-[#8A8880] mb-2">Non-Organic</p>
                <div className="space-y-2">
                  {['Polyester', 'Nylon', 'Rayon'].map(n => (
                    <Checkbox key={n} value={n} checked={organicNonorganic.includes(n)} onChange={togglesetOrganicNonorganic} label={n} />
                  ))}
                </div>
              </div>
            </FilterAccordion>

            <FilterAccordion title="Garment Type" count={subCategory.length}>
              <div className="space-y-2">
                {['Topwear', 'Bottomwear', 'Winterwear'].map(t => (
                  <Checkbox key={t} value={t} checked={subCategory.includes(t)} onChange={toggleSubCategory} label={t} />
                ))}
              </div>
            </FilterAccordion>

            <FilterAccordion title="Topwear" count={topwearCategory.length}>
              <div className="space-y-2">
                {['T-Shirt', 'Shirt', 'Polo', 'Denim'].map(t => (
                  <Checkbox key={t} value={t} checked={topwearCategory.includes(t)} onChange={togglesetTopwearCategory} label={t} />
                ))}
              </div>
            </FilterAccordion>

            <FilterAccordion title="Bottomwear" count={bottomwearCategory.length} last>
              <div className="space-y-2">
                {['Jeans', 'Trousers', 'Cargo', 'Staright'].map(b => (
                  <Checkbox key={b} value={b} checked={bottomwearCategory.includes(b)} onChange={togglesetBottomwearCategory} label={b} />
                ))}
              </div>
            </FilterAccordion>
          </div>

          <div className="flex-1 min-w-0">
            <ProductGrid products={filterProducts} clearFilters={clearAllFilters} />
          </div>
        </div>

        {/* MOBILE FILTER DRAWER */}
        {showFilter && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowFilter(false)} />
            <div
              id="mobile-filter-sidebar"
              className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-[#FAF9F6] shadow-2xl overflow-y-auto animate-slide-in"
            >
              <div className="sticky top-0 bg-[#FAF9F6] border-b border-[#E4E1D9] p-4 flex justify-between items-center z-10">
                <h3 className="text-xs uppercase tracking-[0.14em] font-semibold">Refine</h3>
                <div className="flex items-center gap-4">
                  {activeFiltersCount() > 0 && (
                    <button onClick={clearAllFilters} className="text-[11px] uppercase tracking-[0.08em] text-[#2A4CFF] font-medium">Clear all</button>
                  )}
                  <button onClick={() => setShowFilter(false)} className="text-2xl leading-5 text-[#15151A]">&times;</button>
                </div>
              </div>
              <div className="px-4 pb-28">
                <FilterAccordion title="Color" defaultOpen count={color.length}>
                  <div className="grid grid-cols-2 gap-2.5">
                    {['Red', 'Green', 'Pink', 'Yellow', 'Black', 'Silver', 'White', 'Golden', 'Blue'].map(c => (
                      <Checkbox key={c} value={c} checked={color.includes(c)} onChange={togglesetColor} label={c} />
                    ))}
                  </div>
                </FilterAccordion>
                <FilterAccordion title="Material" count={organicNonorganic.length}>
                  <div className="mb-4">
                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#8A8880] mb-2">Organic</p>
                    <div className="space-y-2">
                      {['OrganicCotton', 'BambooFabric', 'WoolSweaters'].map(o => (
                        <Checkbox key={o} value={o} checked={organicNonorganic.includes(o)} onChange={togglesetOrganicNonorganic} label={o} />
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.1em] text-[#8A8880] mb-2">Non-Organic</p>
                    <div className="space-y-2">
                      {['Polyester', 'Nylon', 'Rayon'].map(n => (
                        <Checkbox key={n} value={n} checked={organicNonorganic.includes(n)} onChange={togglesetOrganicNonorganic} label={n} />
                      ))}
                    </div>
                  </div>
                </FilterAccordion>
                <FilterAccordion title="Garment Type" count={subCategory.length}>
                  <div className="space-y-2">
                    {['Topwear', 'Bottomwear', 'Winterwear'].map(t => (
                      <Checkbox key={t} value={t} checked={subCategory.includes(t)} onChange={toggleSubCategory} label={t} />
                    ))}
                  </div>
                </FilterAccordion>
                <FilterAccordion title="Topwear" count={topwearCategory.length}>
                  <div className="space-y-2">
                    {['T-Shirt', 'Shirt', 'Polo', 'Denim'].map(t => (
                      <Checkbox key={t} value={t} checked={topwearCategory.includes(t)} onChange={togglesetTopwearCategory} label={t} />
                    ))}
                  </div>
                </FilterAccordion>
                <FilterAccordion title="Bottomwear" count={bottomwearCategory.length} last>
                  <div className="space-y-2">
                    {['Jeans', 'Trousers', 'Cargo', 'Staright'].map(b => (
                      <Checkbox key={b} value={b} checked={bottomwearCategory.includes(b)} onChange={togglesetBottomwearCategory} label={b} />
                    ))}
                  </div>
                </FilterAccordion>
              </div>
              <div className="sticky bottom-0 bg-[#FAF9F6] border-t border-[#E4E1D9] p-4">
                <button
                  onClick={() => setShowFilter(false)}
                  className="w-full bg-[#15151A] text-white py-3.5 rounded-full text-xs uppercase tracking-[0.12em] font-medium"
                >
                  Show {filterProducts.length} {filterProducts.length === 1 ? 'Result' : 'Results'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MOBILE GRID */}
        <div className="md:hidden">
          <ProductGrid products={filterProducts} clearFilters={clearAllFilters} />
        </div>
      </div>
    </div>
  )
}

// ---------- Presentational helpers ----------

const FilterAccordion = ({ title, children, defaultOpen = false, count = 0, last = false }) => {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`${last ? '' : 'border-b border-[#E4E1D9]'} py-4`}>
      <button
        type="button"
        onClick={() => setOpen(prev => !prev)}
        className="w-full flex items-center justify-between text-left"
      >
        <span className="text-xs uppercase tracking-[0.12em] font-medium text-[#15151A] flex items-center gap-2">
          {title}
          {count > 0 && (
            <span className="bg-[#EEF0FF] text-[#2A4CFF] text-[10px] font-semibold rounded-full w-4 h-4 flex items-center justify-center">
              {count}
            </span>
          )}
        </span>
        <svg
          className={`w-3.5 h-3.5 text-[#8A8880] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="mt-4">{children}</div>}
    </div>
  )
}

const Checkbox = ({ value, checked, onChange, label }) => (
  <label className="flex items-center gap-2.5 text-[13px] text-[#4A4A45] cursor-pointer group">
    <span className={`w-4 h-4 flex-shrink-0 border rounded-[3px] flex items-center justify-center transition-colors ${checked ? 'bg-[#15151A] border-[#15151A]' : 'border-[#C9C6BC] group-hover:border-[#15151A]'}`}>
      {checked && (
        <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      )}
    </span>
    <input type="checkbox" className="sr-only" value={value} onChange={onChange} checked={checked} />
    <span className={checked ? 'text-[#15151A] font-medium' : ''}>{label}</span>
  </label>
)

const ProductGrid = ({ products, clearFilters }) => (
  <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8">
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
      <div className="col-span-full text-center py-20">
        <p className="text-sm uppercase tracking-[0.1em] text-[#8A8880] mb-4">No products match your filters</p>
        <button onClick={clearFilters} className="text-xs uppercase tracking-[0.1em] font-medium bg-[#15151A] text-white px-6 py-3 rounded-full">
          Clear filters
        </button>
      </div>
    )}
  </div>
)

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