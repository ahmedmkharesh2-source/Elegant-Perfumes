import React, { useState } from 'react';
import { products3 } from './data';
import Product from './Product';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
      <div className="contact-page">
        {/* Contact Hero */}
        <section className="contact-hero py-5">
          <div className="container text-center">
            <h1 className="contact-title">تواصل معنا</h1>
            <p className="contact-subtitle text-muted">
              نحن هنا لمساعدتك! تواصل معنا للاستفسارات أو الاقتراحات
            </p>
          </div>
        </section>

        {/* Contact Info & Form */}
        <section className="contact-section py-5">
          <div className="container">
            <div className="row g-5">
              {/* Contact Info */}
              <div className="col-lg-4">
                <div className="contact-info-card">
                  <h3 className="mb-4">معلومات التواصل</h3>

                  <div className="contact-item d-flex align-items-start mb-4">
                    <div className="contact-icon">
                      <i className="bi bi-geo-alt-fill text-gold fs-4"></i>
                    </div>
                    <div className="me-3">
                      <h5>العنوان</h5>
                      <p className="text-muted">صنعاء، اليمن - شارع الستين</p>
                    </div>
                  </div>

                  <div className="contact-item d-flex align-items-start mb-4">
                    <div className="contact-icon">
                      <i className="bi bi-telephone-fill text-gold fs-4"></i>
                    </div>
                    <div className="me-3">
                      <h5>الهاتف</h5>
                      <p className="text-muted">+967 777 123 456</p>
                    </div>
                  </div>

                  <div className="contact-item d-flex align-items-start mb-4">
                    <div className="contact-icon">
                      <i className="bi bi-envelope-fill text-gold fs-4"></i>
                    </div>
                    <div className="me-3">
                      <h5>البريد الإلكتروني</h5>
                      <p className="text-muted">info@fovz.com</p>
                    </div>
                  </div>

                  <div className="contact-item d-flex align-items-start">
                    <div className="contact-icon">
                      <i className="bi bi-clock-fill text-gold fs-4"></i>
                    </div>
                    <div className="me-3">
                      <h5>ساعات العمل</h5>
                      <p className="text-muted">السبت - الخميس: 9:00 ص - 10:00 م</p>
                    </div>
                  </div>

                  <div className="social-contact mt-4">
                    <h5 className="mb-3">تابعنا</h5>
                    <div className="d-flex gap-2">
                      <a href="#" className="social-link-sm"><i className="bi bi-facebook"></i></a>
                      <a href="#" className="social-link-sm"><i className="bi bi-instagram"></i></a>
                      <a href="#" className="social-link-sm"><i className="bi bi-twitter-x"></i></a>
                      <a href="#" className="social-link-sm"><i className="bi bi-whatsapp"></i></a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="col-lg-8">
                <div className="contact-form-card">
                  <h3 className="mb-4">أرسل لنا رسالة</h3>

                  {submitted && (
                    <div className="alert alert-success mb-4">
                      <i className="bi bi-check-circle-fill me-2"></i>
                      تم إرسال رسالتك بنجاح! سنتواصل معك قريباً
                    </div>
                  )}

                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">الاسم الكامل *</label>
                        <input 
                          type="text" 
                          name="name"
                          className="form-control" 
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="أدخل اسمك"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">البريد الإلكتروني *</label>
                        <input 
                          type="email" 
                          name="email"
                          className="form-control" 
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="example@email.com"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">رقم الهاتف</label>
                        <input 
                          type="tel" 
                          name="phone"
                          className="form-control" 
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="777123456"
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">الموضوع</label>
                        <select 
                          name="subject"
                          className="form-select"
                          value={formData.subject}
                          onChange={handleChange}
                        >
                          <option value="">اختر الموضوع</option>
                          <option value="inquiry">استفسار</option>
                          <option value="complaint">شكوى</option>
                          <option value="suggestion">اقتراح</option>
                          <option value="order">طلب</option>
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="form-label">الرسالة *</label>
                        <textarea 
                          name="message"
                          className="form-control" 
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          placeholder="اكتب رسالتك هنا..."
                        ></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-gold btn-lg px-5">
                          <i className="bi bi-send me-2"></i>
                          إرسال الرسالة
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="map-section py-5">
          <div className="container">
            <div className="map-wrapper rounded-4 overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3844.5!2d44.2!3d15.35!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDIxJzAwLjAiTiA0NMKwMTInMDAuMCJF!5e0!3m2!1sar!2sye!4v1"
                width="100%" 
                height="400" 
                style={{ border: 0 }}
                allowFullScreen="" 
                loading="lazy"
                title="موقع المتجر"
              ></iframe>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="products-section py-5 bg-light">
          <div className="container">
            <div className="text-center mb-5">
              <h2 className="section-title">منتجاتنا المقترحة</h2>
              <div className="title-underline"></div>
            </div>
            <div className="row g-4">
              {products3.map((product, index) => (
                <Product key={index} product={product} />
              ))}
            </div>
          </div>
        </section>
      </div>
    );
};

export default Contact;