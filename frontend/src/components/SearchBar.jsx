import React, { useContext, useEffect, useState } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import { useLocation } from 'react-router-dom';

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } = useContext(ShopContext);
  const [visible, setVisible] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);

  const location = useLocation();

  // Example list of suggestions - replace with real data if needed
  const suggestions = [
    "T-Shirt",
    "Shirt",
    "Hoodies",
    "Jeans",
    "Sneakers",
    "Caps",
    "Joggers",
    "Sunglasses"
  ];

  useEffect(() => {
    const visiblePaths = [ 'collection', 'womens', 'mens', 'accessories'];
    setVisible(visiblePaths.some(path => location.pathname.includes(path)));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location]);

  // Update suggestions when search text changes
  useEffect(() => {
    if (search.trim() === "") {
      setFilteredSuggestions([]);
    } else {
      const filtered = suggestions.filter(item =>
        item.toLowerCase().includes(search.toLowerCase())
      );
      setFilteredSuggestions(filtered);
    }
  }, [search]);

  const handleSuggestionClick = (suggestion) => {
    setSearch(suggestion);
    setFilteredSuggestions([]);
  };

  return showSearch && visible ? (
    <div className='border-t border-b bg-gray-50 text-center relative'>
      <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-1 my-5 mx-3 w-[85%] sm:w-1/2'>
        <input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === 'Enter') {
      setFilteredSuggestions([]);
    }
  }}
  className='flex-1 outline-none bg-inherit text-sm'
  type='text'
  placeholder='Search'
/>

        <img className='w-4' src={assets.search_icon} />
      </div>
      <img onClick={() => setShowSearch(false)} className='inline w-3 cursor-pointer' src={assets.cross_icon} />

      {/* Suggestions List */}
      {filteredSuggestions.length > 0 && (
        <div className="absolute left-1/2 -mt-2 transform -translate-x-1/2 w-[90%] sm:w-1/2 bg-white shadow border z-10 text-left">
          {filteredSuggestions.map((item, index) => (
            <div
              key={index}
              className="px-4 py-2 hover:bg-gray-200 cursor-pointer text-sm"
              onClick={() => handleSuggestionClick(item)}
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  ) : null;
};

export default SearchBar;
