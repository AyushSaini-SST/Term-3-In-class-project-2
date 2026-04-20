const Filters = ({ 
  categories, 
  selectedCategory, 
  setSelectedCategory, 
  priceRange, 
  setPriceRange, 
  sortBy, 
  setSortBy 
}) => {
  return (
    <div className="filters-container">
      <div className="filter-group">
        <h3>Categories</h3>
        <div className="category-tabs">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`tab-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <h3>Price Range</h3>
        <select className="filter-select" value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
          <option value="all">All Prices</option>
          <option value="0-33">Under ₹ 5,000</option>
          <option value="33-100">₹ 5,000 - ₹ 15,000</option>
          <option value="100-334">₹ 15,000 - ₹ 50,000</option>
          <option value="334-999999">Over ₹ 50,000</option>
        </select>
      </div>

      <div className="filter-group">
        <h3>Sort By</h3>
        <select className="filter-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Rating</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
