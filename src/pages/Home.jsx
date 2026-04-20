import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { products, categories, loading } = useProducts();

  const featuredProducts = products.slice(0, 6);
  const displayCategories = categories.filter(c => c !== 'all');

  return (
    <div className="page-container home-page" style={{ gap: '0' }}>
      
      {/* ELEVATED HERO SECTION */}
      <section className="hero-section" style={{ 
        position: 'relative',
        background: 'radial-gradient(circle at center top, rgba(255,255,255,0.1) 0%, transparent 60%)',
        color: 'var(--primary-color)', 
        padding: '10rem 2rem 8rem 2rem', 
        textAlign: 'center', 
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '5.5rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 300, lineHeight: 1.1, fontFamily: 'Cormorant Garamond' }}>
            Timeless<br/>Elegance
          </h1>
          <p style={{ fontSize: '1rem', marginBottom: '4rem', opacity: 0.7, maxWidth: '450px', letterSpacing: '0.05em', lineHeight: 2, fontFamily: 'Montserrat', fontWeight: 300 }}>
            Curated pieces for a refined lifestyle. Uncompromising quality meets understated, definitive design.
          </p>
          <Link to="/products" className="hero-link" style={{ 
            textTransform: 'uppercase', 
            letterSpacing: '0.2em', 
            fontSize: '0.8rem', 
            fontFamily: 'Montserrat', 
            paddingBottom: '0.5rem', 
            borderBottom: '1px solid var(--primary-color)',
            transition: 'opacity 0.4s ease',
            color: 'var(--primary-color)'
          }}>
            Discover Collection <span style={{ marginLeft: '0.75rem', fontSize: '1.2em', verticalAlign: 'middle' }}>→</span>
          </Link>
        </div>
      </section>

      {/* HAILINE ASYMMETRIC GRID FOR SELECTIONS */}
      <section className="categories-section" style={{ textAlign: 'center', padding: '6rem 2rem', maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
        <h2 style={{ marginBottom: '4rem', fontSize: '2rem', letterSpacing: '0.05em', fontWeight: 400 }}>The Curations</h2>
        
        <div className="categories-grid" style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
          gap: '1px',
          background: 'var(--border-color)',
          border: '1px solid var(--border-color)' 
        }}>
          {displayCategories.map((cat, index) => (
            <Link to="/products" key={cat} className="category-card editorial-card" style={{ 
              background: 'var(--bg-color)', 
              padding: index % 2 === 0 ? '3.5rem 1.5rem' : '5rem 1.5rem', 
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textTransform: 'uppercase', 
              letterSpacing: '0.2em',
              transition: 'background 0.5s ease',
              position: 'relative'
             }}>
              <span style={{ display: 'block', fontSize: '0.65rem', color: 'var(--text-muted)', marginBottom: '1.5rem', fontFamily: 'Montserrat', letterSpacing: '0.3em' }}>
                0{index + 1}
              </span>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--primary-color)', margin: 0, fontFamily: 'Cormorant Garamond', fontWeight: 400 }}>
                {cat}
              </h3>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED SIGNATURE COLLECTION */}
      <section className="featured-section" style={{ padding: '4rem 2rem 8rem 2rem' }}>
        <h2 style={{ marginBottom: '4rem', fontSize: '2rem', textAlign: 'center', letterSpacing: '0.05em', fontWeight: 400 }}>Signature Collection</h2>
        {loading ? (
          <div className="loader">Preparing collection...</div>
        ) : (
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={40}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 }
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="featured-swiper"
            style={{ paddingBottom: '3rem' }}
          >
            {featuredProducts.map(product => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </section>
    </div>
  );
};

export default Home;
