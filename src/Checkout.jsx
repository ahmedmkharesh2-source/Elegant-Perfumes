import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './contxts/CartContext';

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, subtotal, discount, shipping, total, clearCart } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    paymentMethod: 'cod' // cash on delivery
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [paidTotal, setPaidTotal] = useState(0);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const finalTotal = total;

    // Simulate order processing
    setTimeout(() => {
      const orderNum = 'FOVZ-' + Math.random().toString(36).substr(2, 9).toUpperCase();
      setOrderNumber(orderNum);
      setPaidTotal(finalTotal);
      setOrderPlaced(true);
      clearCart();
      setIsSubmitting(false);
    }, 2000);
  };

  if (cartItems.length === 0 && !orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container py-5 text-center">
          <div className="empty-checkout">
            <i className="bi bi-cart-x fs-1 text-muted"></i>
            <h3 className="mt-3">سلة التسوق فارغة</h3>
            <p className="text-muted">لا يمكن إتمام الشراء بدون منتجات</p>
            <button className="btn btn-gold btn-lg mt-3" onClick={() => navigate('/')}>
              <i className="bi bi-shop me-2"></i>تسوق الآن
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container py-5">
          <div className="order-success text-center">
            <div className="success-icon mb-4">
              <i className="bi bi-check-circle-fill text-success" style={{fontSize: '5rem'}}></i>
            </div>
            <h2 className="mb-3">تم الطلب بنجاح!</h2>
            <p className="text-muted mb-4">شكراً لثقتك بنا. سنتواصل معك قريباً لتأكيد الطلب.</p>

            <div className="order-details-card mx-auto" style={{maxWidth: '500px'}}>
              <div className="card border-0 shadow-sm rounded-4 p-4">
                <h5 className="mb-3">تفاصيل الطلب</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">رقم الطلب:</span>
                  <span className="fw-bold text-gold">{orderNumber}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">الاسم:</span>
                  <span className="fw-bold">{formData.fullName}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">الهاتف:</span>
                  <span className="fw-bold">{formData.phone}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">العنوان:</span>
                  <span className="fw-bold">{formData.city} - {formData.address}</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between">
                  <span className="fw-bold">المجموع الكلي:</span>
                  <span className="fw-bold text-gold fs-4">{paidTotal.toFixed(0)} ر.س</span>
                </div>
              </div>
            </div>

            <button className="btn btn-gold btn-lg mt-4 px-5" onClick={() => navigate('/')}>
              <i className="bi bi-shop me-2"></i>مواصلة التسوق
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      {/* Header */}
      <section className="checkout-hero py-4">
        <div className="container">
          <h1 className="checkout-title">
            <i className="bi bi-credit-card me-2"></i>
            إتمام الشراء
          </h1>
          <p className="text-muted">أكمل بياناتك لإتمام الطلب</p>
        </div>
      </section>

      <section className="checkout-content py-5">
        <div className="container">
          <div className="row g-4">
            {/* Order Form */}
            <div className="col-lg-8">
              <div className="checkout-form-card">
                <h4 className="mb-4"><i className="bi bi-person me-2"></i>بيانات الشحن</h4>

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">الاسم الكامل *</label>
                      <input 
                        type="text" 
                        name="fullName"
                        className="form-control" 
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        placeholder="محمد أحمد"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">رقم الهاتف *</label>
                      <input 
                        type="tel" 
                        name="phone"
                        className="form-control" 
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="777123456"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">البريد الإلكتروني</label>
                      <input 
                        type="email" 
                        name="email"
                        className="form-control" 
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">المدينة *</label>
                      <select 
                        name="city"
                        className="form-select"
                        value={formData.city}
                        onChange={handleChange}
                        required
                      >
                        <option value="">اختر المدينة</option>
                        <option value="صنعاء">صنعاء</option>
                        <option value="عدن">عدن</option>
                        <option value="تعز">تعز</option>
                        <option value="الحديدة">الحديدة</option>
                        <option value="إب">إب</option>
                        <option value="المكلا">المكلا</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">العنوان التفصيلي *</label>
                      <input 
                        type="text" 
                        name="address"
                        className="form-control" 
                        value={formData.address}
                        onChange={handleChange}
                        required
                        placeholder="حي... شارع... منزل..."
                      />
                    </div>
                  </div>

                  <hr className="my-4" />

                  <h4 className="mb-4"><i className="bi bi-wallet2 me-2"></i>طريقة الدفع</h4>

                  <div className="payment-methods">
                    <div className="form-check payment-option mb-3">
                      <input 
                        className="form-check-input" 
                        type="radio" 
                        name="paymentMethod"
                        id="cod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleChange}
                      />
                      <label className="form-check-label d-flex align-items-center gap-3" htmlFor="cod">
                        <div className="payment-icon">
                          <i className="bi bi-cash-coin fs-3 text-gold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">الدفع عند الاستلام</h6>
                          <small className="text-muted">ادفع نقداً عند استلام طلبك</small>
                        </div>
                      </label>
                    </div>

                    <div className="form-check payment-option mb-3 opacity-50">
                      <input 
                        className="form-check-input" 
                        type="radio" 
                        name="paymentMethod"
                        id="card"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={handleChange}
                        disabled
                      />
                      <label className="form-check-label d-flex align-items-center gap-3" htmlFor="card">
                        <div className="payment-icon">
                          <i className="bi bi-credit-card fs-3 text-gold"></i>
                        </div>
                        <div>
                          <h6 className="mb-0">بطاقة ائتمانية</h6>
                          <small className="text-muted">قريباً - Visa / Mastercard</small>
                        </div>
                      </label>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-gold btn-lg w-100 mt-4"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        جاري معالجة الطلب...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-check-circle me-2"></i>
                        تأكيد الطلب
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Order Summary */}
            <div className="col-lg-4">
              <div className="checkout-summary-card">
                <h4 className="mb-4"><i className="bi bi-bag me-2"></i>ملخص الطلب</h4>

                <div className="checkout-items">
                  {cartItems.map((item) => (
                    <div key={item.id} className="checkout-item d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
                      <img src={item.img} alt={item.title} className="rounded-3" style={{width: '60px', height: '60px', objectFit: 'cover'}} />
                      <div className="flex-grow-1">
                        <h6 className="mb-0">{item.title}</h6>
                        <small className="text-muted">{item.quantity} × {item.price} ر.س</small>
                      </div>
                      <span className="fw-bold">{item.price * item.quantity} ر.س</span>
                    </div>
                  ))}
                </div>

                <div className="checkout-totals mt-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">المجموع الفرعي</span>
                    <span>{subtotal} ر.س</span>
                  </div>
                  {discount > 0 && (
                    <div className="d-flex justify-content-between mb-2 text-success">
                      <span>خصم الكوبون</span>
                      <span>-{discount.toFixed(0)} ر.س</span>
                    </div>
                  )}
                  <div className="d-flex justify-content-between mb-2">
                    <span className="text-muted">الشحن</span>
                    <span>{shipping === 0 ? 'مجاني' : `${shipping} ر.س`}</span>
                  </div>
                  <hr />
                  <div className="d-flex justify-content-between">
                    <span className="fw-bold">الإجمالي</span>
                    <span className="fw-bold text-gold fs-4">{total.toFixed(0)} ر.س</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Checkout;