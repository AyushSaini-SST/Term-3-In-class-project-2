import { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';

const Products = () => {
  const { products, categories, loading, error } = useProducts();
  
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (debouncedSearch) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price range filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter(p => p.price >= min && p.price <= max);
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, debouncedSearch, selectedCategory, priceRange, sortBy]);

  if (loading) return <div className="loader">Preparing collection...</div>;
  if (error) return <div className="error-state">{error}</div>;

  return (
    <div className="page-container">
      <div className="page-header products-header">
        <h1 style={{ fontSize: '2.5rem', fontWeight: 400, marginBottom: '0.5rem' }}>The Collection</h1>
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>
      <div className="products-layout">
        <aside className="products-sidebar">
          <Filters 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />
        </aside>
        <div className="products-main">
          <div className="results-count" style={{ marginBottom: '2rem', fontFamily: 'Montserrat', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Showing {filteredAndSortedProducts.length} results
          </div>
          <ProductGrid products={filteredAndSortedProducts} />
        </div>
      </div>
    </div>
  );
};

export default Products;
