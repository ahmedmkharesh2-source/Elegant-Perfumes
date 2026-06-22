import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from './contxts/CartContext'

const Product = ({ product }) => {
  const navigate = useNavigate()
  const { addToCart, totalItems } = useCart()
  const [isHovered, setIsHovered] = useState(false)
  const [inCart, setInCart] = useState(false)

  const addToCartHandler = (e) => {
    e.stopPropagation() // Prevent navigation when clicking add to cart
    addToCart(product, 1)
    setInCart(true)
    setTimeout(() => setInCart(false), 2000)
  }

  const goToDetails = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <div 
      className="col-lg-3 col-md-4 col-sm-6"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`product-card ${isHovered ? 'hovered' : ''}`}
        onClick={goToDetails}
        style={{ cursor: 'pointer' }}
      >
        <div className="product-badge">
          {product.stock > 0 ? (
            <span className="badge bg-success">متوفر</span>
          ) : (
            <span className="badge bg-danger">نفذت الكمية</span>
          )}
          {product.discount && (
            <span className="badge bg-danger discount-badge">-{product.discount}%</span>
          )}
        </div>

        <div className="product-img-wrapper">
          <img src={product.img} alt={product.title} className="product-img" />
          <div className="product-overlay">
            <button 
              className="btn btn-quick-view"
              onClick={(e) => {
                e.stopPropagation()
                goToDetails()
              }}
            >
              <i className="bi bi-eye"></i>
            </button>
            <button 
              className="btn btn-wishlist"
              onClick={(e) => e.stopPropagation()}
            >
              <i className="bi bi-heart"></i>
            </button>
          </div>
        </div>

        <div className="product-info p-3">
          <div className="product-rating mb-2">
            {[...Array(5)].map((_, i) => (
              <i key={i} className={`bi bi-star${i < (product.rating || 4) ? '-fill' : ''} text-warning`}></i>
            ))}
            <span className="text-muted small ms-1">({product.reviews || 15})</span>
          </div>

          <h5 className="product-title">{product.title}</h5>

          {product.description && (
            <p className="product-desc text-muted small">{product.description}</p>
          )}

          <div className="product-price mt-3">
            <span className="current-price">{product.price} ر.س</span>
            {product.oldPrice && (
              <span className="old-price text-muted text-decoration-line-through ms-2">
                {product.oldPrice} ر.س
              </span>
            )}
          </div>

          <button 
            className={`btn btn-add-cart w-100 mt-3 ${inCart ? 'added' : ''}`}
            onClick={addToCartHandler}
          >
            {inCart ? (
              <>
                <i className="bi bi-check-circle me-1"></i>
                تمت الإضافة
              </>
            ) : (
              <>
                <i className="bi bi-cart-plus me-1"></i>
                أضف للسلة
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Product