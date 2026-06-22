import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './contxts/CartContext';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQuantity, clearCart, subtotal, totalItems } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === 'fovz20') {
      setCouponApplied(true);
    }
  };

  const discount = couponApplied ? subtotal * 0.2 : 0;
  const shipping = subtotal > 500 ? 0 : 30;
  const total = subtotal - discount + shipping;

  return (
    <div className="cart-page">
      {/* Cart Header */}
      <section className="cart-hero py-5">
        <div className="container text-center">
          <h1 className="cart-title">
            <i className="bi bi-cart3 me-2"></i>
            سلة التسوق
          </h1>
          <p className="text-muted">{totalItems} منتجات في سلتك</p>
        </div>
      </section>

      {/* Cart Content */}
      <section className="cart-content py-5">
        <div className="container">
          {cartItems.length === 0 ? (
            <div className="empty-cart text-center py-5">
              <i className="bi bi-cart-x fs-1 text-muted"></i>
              <h3 className="mt-3">سلة التسوق فارغة</h3>
              <p className="text-muted">ابدأ التسوق واكتشف منتجاتنا الرائعة</p>
              <button className="btn btn-gold btn-lg mt-3" onClick={() => navigate('/')}>
                <i className="bi bi-shop me-2"></i>تسوق الآن
              </button>
            </div>
          ) : (
            <div className="row g-4">
              {/* Cart Items */}
              <div className="col-lg-8">
                <div className="cart-items-card">
                  <div className="table-responsive">
                    <table className="table cart-table">
                      <thead>
                        <tr>
                          <th>المنتج</th>
                          <th>السعر</th>
                          <th>الكمية</th>
                          <th>المجموع</th>
                          <th></th>
                        </tr>
                      </thead>
                      <tbody>
                        {cartItems.map((item) => (
                          <tr key={item.id}>
                            <td>
                              <div className="d-flex align-items-center gap-3">
                                <img src={item.img} alt={item.title} className="cart-item-img rounded-3" />
                                <div>
                                  <h6 className="mb-1">{item.title}</h6>
                                  <span className="text-muted small">متوفر: {item.stock}</span>
                                </div>
                              </div>
                            </td>
                            <td className="align-middle">{item.price} ر.س</td>
                            <td className="align-middle">
                              <div className="quantity-control d-flex align-items-center gap-2">
                                <button 
                                  className="btn btn-sm btn-outline-dark rounded-circle"
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                >
                                  <i className="bi bi-dash"></i>
                                </button>
                                <span className="fw-bold">{item.quantity}</span>
                                <button 
                                  className="btn btn-sm btn-outline-dark rounded-circle"
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                >
                                  <i className="bi bi-plus"></i>
                                </button>
                              </div>
                            </td>
                            <td className="align-middle fw-bold">{item.price * item.quantity} ر.س</td>
                            <td className="align-middle">
                              <button 
                                className="btn btn-link text-danger p-0"
                                onClick={() => removeFromCart(item.id)}
                              >
                                <i className="bi bi-trash fs-5"></i>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Coupon */}
                  <div className="coupon-section mt-4 p-3 bg-light rounded-3">
                    <div className="row g-2">
                      <div className="col-md-6">
                        <div className="input-group">
                          <input 
                            type="text" 
                            className="form-control" 
                            placeholder="أدخل كود الخصم"
                            value={couponCode}
                            onChange={(e) => setCouponCode(e.target.value)}
                          />
                          <button className="btn btn-dark" onClick={applyCoupon}>
                            <i className="bi bi-tag me-1"></i>تطبيق
                          </button>
                        </div>
                        {couponApplied && (
                          <span className="text-success small mt-1 d-block">
                            <i className="bi bi-check-circle me-1"></i>تم تطبيق خصم 20%!
                          </span>
                        )}
                        <span className="text-muted small">جرب: fovz20</span>
                      </div>
                      <div className="col-md-6 text-md-end">
                        <button className="btn btn-outline-dark" onClick={clearCart}>
                          <i className="bi bi-trash me-1"></i>إفراغ السلة
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cart Summary */}
              <div className="col-lg-4">
                <div className="cart-summary-card">
                  <h4 className="mb-4">ملخص الطلب</h4>

                  <div className="summary-row d-flex justify-content-between mb-2">
                    <span>المجموع الفرعي</span>
                    <span>{subtotal} ر.س</span>
                  </div>

                  {discount > 0 && (
                    <div className="summary-row d-flex justify-content-between mb-2 text-success">
                      <span>خصم الكوبون</span>
                      <span>-{discount.toFixed(0)} ر.س</span>
                    </div>
                  )}

                  <div className="summary-row d-flex justify-content-between mb-2">
                    <span>الشحن</span>
                    <span>{shipping === 0 ? 'مجاني' : `${shipping} ر.س`}</span>
                  </div>

                  {shipping > 0 && (
                    <p className="text-muted small">
                      <i className="bi bi-info-circle me-1"></i>
                      شحن مجاني للطلبات فوق 500 ر.س
                    </p>
                  )}

                  <hr />

                  <div className="summary-row d-flex justify-content-between mb-4">
                    <span className="fs-5 fw-bold">الإجمالي</span>
                    <span className="fs-4 fw-bold text-gold">{total.toFixed(0)} ر.س</span>
                  </div>

                  <button 
                    className="btn btn-gold w-100 btn-lg mb-3"
                    onClick={() => navigate('/checkout')}
                  >
                    <i className="bi bi-credit-card me-2"></i>
                    إتمام الشراء
                  </button>

                  <button className="btn btn-outline-dark w-100" onClick={() => navigate('/')}>
                    <i className="bi bi-arrow-right me-2"></i>
                    مواصلة التسوق
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Cart;