import { Link, useLocation } from "react-router-dom";
import { useCart } from '../contxts/CartContext';

const Navbar = () => {
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (path) => location.pathname === path ? "active" : "";

  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
          <div className="brand-icon">
            <i className="bi bi-droplet-fill"></i>
          </div>
          <div className="brand-text">
            <span className="brand-name">الانيق</span>
            <small className="brand-subtitle d-block">للعطور الفاخرة</small>
          </div>
        </Link>

        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-1">
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/")}`} to="/">
                <i className="bi bi-house-door me-1"></i>
                الرئيسية
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/about")}`} to="/about">
                <i className="bi bi-info-circle me-1"></i>
                من نحن
              </Link>
            </li>
            <li className="nav-item">
              <Link className={`nav-link ${isActive("/contact")}`} to="/contact">
                <i className="bi bi-envelope me-1"></i>
                تواصل معنا
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            {/* ✅ Cart with real count */}
            <Link to="/cart" className="btn btn-cart position-relative">
              <i className="bi bi-cart3 fs-5"></i>
              {totalItems > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                  {totalItems}
                </span>
              )}
            </Link>

            <Link to="/signup" className="btn btn-gold">
              <i className="bi bi-person-plus me-1"></i>
              تسجيل
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;