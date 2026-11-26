import React from 'react'
import { products2 } from './data'
import Product from './Product'

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="about-img-wrapper">
                <img 
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600" 
                  alt="متجر الانيق" 
                  className="about-img rounded-4 shadow-lg"
                />
                <div className="about-badge">
                  <span className="badge-text">10+</span>
                  <span className="badge-sub">سنوات خبرة</span>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <span className="about-label text-gold fw-bold">من نحن</span>
                <h1 className="about-title mt-3 mb-4">متجر الانيق للعطور الفاخرة</h1>
                <p className="about-text text-muted">
                  نحن متخصصون في تقديم أرقى العطور العالمية والشرقية الأصيلة. منذ أكثر من عشر سنوات، 
                  نسعى لتقديم تجربة تسوق فريدة تجمع بين الأصالة والحداثة. نختار كل عطر بعناية 
                  لضمان أعلى معايير الجودة والتميز.
                </p>
                <p className="about-text text-muted">
                  فريقنا يضم خبراء في عالم العطور يمكنهم مساعدتك في اختيار العطر المثالي 
                  الذي يعكس شخصيتك ويترك انطباعاً لا يُنسى.
                </p>

                <div className="about-stats row g-3 mt-4">
                  <div className="col-4">
                    <div className="stat-item text-center">
                      <h3 className="stat-number text-gold">500+</h3>
                      <p className="stat-label text-muted small">منتج متنوع</p>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-item text-center">
                      <h3 className="stat-number text-gold">50K+</h3>
                      <p className="stat-label text-muted small">عميل سعيد</p>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-item text-center">
                      <h3 className="stat-number text-gold">99%</h3>
                      <p className="stat-label text-muted small">رضا العملاء</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section py-5 bg-light">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">قيمنا</h2>
            <div className="title-underline"></div>
          </div>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="value-card text-center p-4">
                <div className="value-icon">
                  <i className="bi bi-gem fs-1 text-gold"></i>
                </div>
                <h4 className="mt-3">الجودة الأولى</h4>
                <p className="text-muted">نختار كل عطر بعناية فائقة لضمان أعلى معايير الجودة</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="value-card text-center p-4">
                <div className="value-icon">
                  <i className="bi bi-heart fs-1 text-gold"></i>
                </div>
                <h4 className="mt-3">الشغف</h4>
                <p className="text-muted">نحب ما نفعله ونؤمن بأن كل عطر يحكي قصة فريدة</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="value-card text-center p-4">
                <div className="value-icon">
                  <i className="bi bi-shield-check fs-1 text-gold"></i>
                </div>
                <h4 className="mt-3">الثقة</h4>
                <p className="text-muted">نبني علاقات طويلة الأمد مع عملائنا على أساس الثقة والأمانة</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="products-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="section-title">منتجاتنا المميزة</h2>
            <div className="title-underline"></div>
          </div>
          <div className="row g-4">
            {products2.map((product, index) => (
              <Product key={index} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default About