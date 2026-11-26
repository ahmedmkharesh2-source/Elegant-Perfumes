import { useState } from "react";
import { categories, products } from "./data";
import Product from "./Product";

const Home = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts = activeCategory === "all" 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
          <div className="carousel-indicators">
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1"></button>
            <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2"></button>
          </div>
          <div className="carousel-inner">
            <div className="carousel-item active">
              <div className="hero-slide hero-slide-1">
                <div className="hero-overlay">
                  <div className="container text-center text-white">
                    <h1 className="display-3 fw-bold mb-3">عطور فاخرة بأصالة عربية</h1>
                    <p className="lead mb-4">اكتشف تشكيلتنا المميزة من أرقى العطور العالمية</p>
                    <button className="btn btn-gold btn-lg px-5">
                      <i className="bi bi-bag me-2"></i>
                      تسوق الآن
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="hero-slide hero-slide-2">
                <div className="hero-overlay">
                  <div className="container text-center text-white">
                    <h1 className="display-3 fw-bold mb-3">عروض خاصة</h1>
                    <p className="lead mb-4">خصومات تصل إلى 50% على تشكيلة مختارة</p>
                    <button className="btn btn-gold btn-lg px-5">اكتشف العروض</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="carousel-item">
              <div className="hero-slide hero-slide-3">
                <div className="hero-overlay">
                  <div className="container text-center text-white">
                    <h1 className="display-3 fw-bold mb-3">توصيل سريع</h1>
                    <p className="lead mb-4">نوصل لك عطرك المفضل أينما كنت</p>
                    <button className="btn btn-gold btn-lg px-5">اطلب الآن</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
            <span className="carousel-control-prev-icon"></span>
          </button>
          <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="features-section py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3 col-6">
              <div className="feature-card text-center">
                <i className="bi bi-truck fs-1 text-gold"></i>
                <h5 className="mt-3">توصيل سريع</h5>
                <p className="text-muted small">توصيل خلال 24-48 ساعة</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="feature-card text-center">
                <i className="bi bi-shield-check fs-1 text-gold"></i>
                <h5 className="mt-3">أصلي 100%</h5>
                <p className="text-muted small">ضمان أصالة المنتج</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="feature-card text-center">
                <i className="bi bi-arrow-repeat fs-1 text-gold"></i>
                <h5 className="mt-3">استبدال سهل</h5>
                <p className="text-muted small">سياسة إرجاع مرنة</p>
              </div>
            </div>
            <div className="col-md-3 col-6">
              <div className="feature-card text-center">
                <i className="bi bi-headset fs-1 text-gold"></i>
                <h5 className="mt-3">دعم 24/7</h5>
                <p className="text-muted small">خدمة عملاء متميزة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">تصنيفاتنا</h2>
            <div className="title-underline"></div>
            <p className="text-muted mt-3">اختر من بين تشكيلتنا المتنوعة</p>
          </div>
          <div className="row g-4 justify-content-center">
            {categories.map((category, index) => (
              <div key={index} className="col-lg-2 col-md-3 col-4">
                <div 
                  className="category-card text-center"
                  onClick={() => setActiveCategory(category.id || "all")}
                >
                  <div className="category-img-wrapper">
                    <img src={category.img} alt={category.title} className="category-img" />
                  </div>
                  <h5 className="category-title mt-3">{category.title}</h5>
                  <span className="category-count">{category.count || 12} منتج</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="products-section py-5 bg-light">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">منتجاتنا المميزة</h2>
            <div className="title-underline"></div>
          </div>
          
          {/* Filter Tabs */}
          <div className="filter-tabs mb-4 text-center">
            <button 
              className={`btn btn-filter ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => setActiveCategory("all")}
            >
              الكل
            </button>
            {categories.map((cat, idx) => (
              <button 
                key={idx}
                className={`btn btn-filter ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="row g-4">
            {filteredProducts.map((product, index) => (
              <Product key={product.id || index} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;