import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="custom-footer">
      <div className="footer-main py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-4 col-md-6">
              <div className="footer-brand">
                <h4 className="text-gold mb-3">
                  <i className="bi bi-droplet-fill me-2"></i>
                  متجر الانيق
                </h4>
                <p className="text-muted">
                  وجهتك الأولى للعطور الفاخرة والأصيلة. نقدم لك تجربة تسوق فريدة مع تشكيلة واسعة من أرقى العطور العالمية.
                </p>
                <div className="social-links mt-3">
                  <a href="#" className="social-link"><i className="bi bi-facebook"></i></a>
                  <a href="#" className="social-link"><i className="bi bi-twitter-x"></i></a>
                  <a href="#" className="social-link"><i className="bi bi-instagram"></i></a>
                  <a href="#" className="social-link"><i className="bi bi-whatsapp"></i></a>
                </div>
              </div>
            </div>
            
            <div className="col-lg-2 col-md-6">
              <h5 className="footer-title">روابط سريعة</h5>
              <ul className="footer-links">
                <li><Link to="/">الرئيسية</Link></li>
                <li><Link to="/about">من نحن</Link></li>
                <li><Link to="/contact">تواصل معنا</Link></li>
                <li><Link to="/signup">التسجيل</Link></li>
              </ul>
            </div>
            
            <div className="col-lg-2 col-md-6">
              <h5 className="footer-title">الفئات</h5>
              <ul className="footer-links">
                <li><a href="#">عطور رجالية</a></li>
                <li><a href="#">عطور نسائية</a></li>
                <li><a href="#">عطور شرقية</a></li>
                <li><a href="#">عطور فرنسية</a></li>
              </ul>
            </div>
            
            <div className="col-lg-4 col-md-6">
              <h5 className="footer-title">النشرة البريدية</h5>
              <p className="text-muted small">اشترك للحصول على أحدث العروض والتخفيضات</p>
              <div className="input-group mt-3">
                <input type="email" className="form-control" placeholder="بريدك الإلكتروني" />
                <button className="btn btn-gold" type="button">
                  <i className="bi bi-send"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom py-3">
        <div className="container text-center">
          <p className="mb-0 text-muted">
            © 2026 متجر الانيق للعطور. جميع الحقوق محفوظة | 
            <span className="text-gold ms-1">صنع بـ <i className="bi bi-heart-fill"></i> في اليمن</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;