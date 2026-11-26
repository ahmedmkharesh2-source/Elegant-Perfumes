import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from './data';
import { useCart } from './contxts/CartContext';

const ProductDetailContent = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [addedToCart, setAddedToCart] = useState(false);

  const inStock = product.stock > 0;

  // منتجات مشابهة: نفس التصنيف، بدون المنتج الحالي (بالمقارنة بالـ id الحقيقي)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!inStock) return;
    addToCart(product, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  // لا نسمح بتجاوز الكمية المتوفرة
  const incrementQty = () => setQuantity(q => Math.min(q + 1, product.stock));
  const decrementQty = () => setQuantity(q => (q > 1 ? q - 1 : 1));

  return (
    <div className="product-detail-page">
      {/* Breadcrumb */}
      <div className="breadcrumb-section py-3 bg-light">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0">
              <li className="breadcrumb-item">
                <button className="btn btn-link p-0 text-decoration-none" onClick={() => navigate('/')}>
                  <i className="bi bi-house-door me-1"></i>الرئيسية
                </button>
              </li>
              <li className="breadcrumb-item">
                <button className="btn btn-link p-0 text-decoration-none" onClick={() => navigate('/')}>
                  المنتجات
                </button>
              </li>
              <li className="breadcrumb-item active" aria-current="page">{product.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Product Main */}
      <section className="product-main py-5">
        <div className="container">
          <div className="row g-5">
            {/* Product Images */}
            <div className="col-lg-6">
              <div className="product-gallery">
                <div className="main-image-wrapper rounded-4 overflow-hidden mb-3">
                  <img src={product.img} alt={product.title} className="main-image w-100" />
                  {product.discount && (
                    <span className="detail-discount-badge">-{product.discount}%</span>
                  )}
                </div>
              </div>
            </div>

            {/* Product Info */}
            <div className="col-lg-6">
              <div className="product-info">
                <div className="product-meta mb-3">
                  {inStock ? (
                    <span className="badge bg-success">متوفر</span>
                  ) : (
                    <span className="badge bg-danger">نفذت الكمية</span>
                  )}
                  <span className="badge bg-light text-dark ms-2">{product.category}</span>
                </div>

                <h1 className="product-detail-title">{product.title}</h1>

                <div className="product-rating mb-3">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className={`bi bi-star${i < (product.rating || 4) ? '-fill' : ''} text-warning`}></i>
                  ))}
                  <span className="text-muted ms-2">({product.reviews || 24} تقييم)</span>
                </div>

                <div className="product-detail-price mb-4">
                  <span className="current-price fs-2 fw-bold text-gold">{product.price} ر.س</span>
                  {product.oldPrice && (
                    <span className="old-price fs-4 text-muted text-decoration-line-through ms-3">
                      {product.oldPrice} ر.س
                    </span>
                  )}
                </div>

                <p className="product-description text-muted mb-4">
                  {product.description || 'عطر فاخر يجمع بين الأصالة والحداثة. تركيبة فريدة تدوم طويلاً وتترك أثراً لا يُنسى.'}
                </p>

                {/* Quantity Selector */}
                <div className="quantity-selector mb-4">
                  <label className="form-label fw-bold">الكمية:</label>
                  <div className="d-flex align-items-center gap-3">
                    <button className="btn btn-outline-dark rounded-circle" onClick={decrementQty}>
                      <i className="bi bi-dash"></i>
                    </button>
                    <span className="quantity-value fs-4 fw-bold">{quantity}</span>
                    <button className="btn btn-outline-dark rounded-circle" onClick={incrementQty}>
                      <i className="bi bi-plus"></i>
                    </button>
                    <span className="text-muted">{product.stock} متوفر</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="product-actions d-flex gap-3 mb-4">
                  <button 
                    className={`btn btn-add-cart-detail flex-grow-1 ${addedToCart ? 'added' : ''}`} 
                    onClick={handleAddToCart}
                    disabled={!inStock}
                  >
                    {addedToCart ? (
                      <><i className="bi bi-check-circle me-2"></i>تمت الإضافة</>
                    ) : (
                      <><i className="bi bi-cart-plus me-2"></i>أضف للسلة</>
                    )}
                  </button>
                  <button className="btn btn-wishlist-detail">
                    <i className="bi bi-heart fs-4"></i>
                  </button>
                </div>

                {/* Product Features */}
                <div className="product-features row g-2">
                  <div className="col-6">
                    <div className="feature-item d-flex align-items-center gap-2">
                      <i className="bi bi-truck text-gold"></i>
                      <span className="small">توصيل سريع</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="feature-item d-flex align-items-center gap-2">
                      <i className="bi bi-shield-check text-gold"></i>
                      <span className="small">ضمان أصالة</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="feature-item d-flex align-items-center gap-2">
                      <i className="bi bi-arrow-repeat text-gold"></i>
                      <span className="small">إرجاع خلال 14 يوم</span>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="feature-item d-flex align-items-center gap-2">
                      <i className="bi bi-headset text-gold"></i>
                      <span className="small">دعم فني</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Tabs */}
      <section className="product-tabs-section py-5 bg-light">
        <div className="container">
          <div className="tabs-card bg-white rounded-4 p-4">
            <ul className="nav nav-tabs border-0 mb-4">
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'description' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('description')}
                >
                  <i className="bi bi-file-text me-1"></i>الوصف
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'specs' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('specs')}
                >
                  <i className="bi bi-list-check me-1"></i>المواصفات
                </button>
              </li>
              <li className="nav-item">
                <button 
                  className={`nav-link ${activeTab === 'reviews' ? 'active' : ''}`} 
                  onClick={() => setActiveTab('reviews')}
                >
                  <i className="bi bi-star me-1"></i>التقييمات
                </button>
              </li>
            </ul>

            <div className="tab-content">
              {activeTab === 'description' && (
                <div className="tab-pane active">
                  <h4 className="mb-3">وصف المنتج</h4>
                  <p className="text-muted">
                    {product.description ||
                      'عطر فاخر يجمع بين الأصالة والحداثة. تركيبة فريدة تدوم طويلاً وتترك أثراً لا يُنسى. مناسب لجميع المناسبات ويمنحك ثقة وجاذبية طوال اليوم.'}
                  {/* 'عطر فاخر يتميز بتركيبة فريدة تجمع بين النفحات الشرقية الأصيلة واللمسات العصرية. 
                    يفتح العطر بمزيج من الحمضيات والتوابل، يتوسطه قلب من الزهور والمسك، وينتهي بقاعدة دافئة من العنبر والخشب. 
                    مثالي للاستخدام اليومي والمناسبات الخاصة.' */}
                  </p>
                  <div className="row mt-4">
                    <div className="col-md-6">
                      <h5>النفحات العليا:</h5>
                      <p className="text-muted">برغموت، ليمون، توابل</p>
                    </div>
                    <div className="col-md-6">
                      <h5>النفحات الوسطى:</h5>
                      <p className="text-muted">ورد، ياسمين، مسك</p>
                    </div>
                    <div className="col-md-6">
                      <h5>النفحات الأساسية:</h5>
                      <p className="text-muted">عنبر، خشب صندل، فانيليا</p>
                    </div>
                    <div className="col-md-6">
                      <h5>مدة الثبات:</h5>
                      <p className="text-muted">8-12 ساعة</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="tab-pane active">
                  <h4 className="mb-3">المواصفات الفنية</h4>
                  <table className="table table-borderless">
                    <tbody>
                      <tr><td className="fw-bold">الحجم:</td><td>100 مل</td></tr>
                      <tr><td className="fw-bold">التركيز:</td><td>أو دو برفيوم (Eau de Parfum)</td></tr>
                      <tr><td className="fw-bold">النوع:</td><td>عطر {product.category}</td></tr>
                      <tr><td className="fw-bold">البلد المصنع:</td><td>فرنسا</td></tr>
                      <tr><td className="fw-bold">العبوة:</td><td>زجاجة فاخرة مع غطاء ذهبي</td></tr>
                      <tr><td className="fw-bold">رمز المنتج:</td><td>FOVZ-{product.id}-2026</td></tr>
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="tab-pane active">
                  <h4 className="mb-3">تقييمات العملاء</h4>
                  <div className="reviews-list">
                    {[1, 2, 3].map((review) => (
                      <div key={review} className="review-item border-bottom pb-3 mb-3">
                        <div className="d-flex align-items-center gap-3 mb-2">
                          <div className="review-avatar bg-gold text-dark rounded-circle d-flex align-items-center justify-content-center" style={{width: '40px', height: '40px'}}>
                            <i className="bi bi-person"></i>
                          </div>
                          <div>
                            <h6 className="mb-0">عميل {review}</h6>
                            <div className="text-warning small">
                              {[...Array(5)].map((_, i) => (
                                <i key={i} className={`bi bi-star${i < 4 ? '-fill' : ''}`}></i>
                              ))}
                            </div>
                          </div>
                          <span className="text-muted small ms-auto">قبل {review} أيام</span>
                        </div>
                        <p className="text-muted mb-0">
                          منتج رائع! رائحة تدوم طويلاً وثبات ممتاز. أنصح به بشدة.
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="related-products py-5">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">منتجات مشابهة</h2>
              <div className="title-underline"></div>
            </div>
            <div className="row g-4">
              {relatedProducts.map((item) => (
                <div key={item.id} className="col-lg-3 col-md-4 col-sm-6">
                  <div
                    className="product-card"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    <div className="product-img-wrapper">
                      <img src={item.img} alt={item.title} className="product-img" />
                    </div>
                    <div className="product-info p-3">
                      <h5 className="product-title">{item.title}</h5>
                      <div className="product-price">
                        <span className="current-price">{item.price} ر.س</span>
                      </div>
                      <button
                        className="btn btn-add-cart w-100 mt-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/product/${item.id}`);
                        }}
                      >
                        <i className="bi bi-eye me-1"></i>عرض التفاصيل
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

// الغلاف: يجيب المنتج بالـ id، والـ key يعيد تهيئة الكمية والتبويب عند تغيير المنتج
const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => String(p.id) === id);

  if (!product) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-emoji-frown fs-1 text-muted"></i>
        <h3 className="mt-3">المنتج غير موجود</h3>
        <button className="btn btn-gold btn-lg mt-3" onClick={() => navigate('/')}>
          <i className="bi bi-shop me-2"></i>العودة للمتجر
        </button>
      </div>
    );
  }

  return <ProductDetailContent key={product.id} product={product} />;
};

export default ProductDetail;