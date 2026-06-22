import { useState } from "react";

const SignUp = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    city: "",
    country: "Yemen",
    agree: false
  });
  const [showResult, setShowResult] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName) newErrors.fullName = "الاسم الكامل مطلوب";
    if (!formData.email.includes("@")) newErrors.email = "بريد إلكتروني غير صالح";
    if (formData.password.length < 6) newErrors.password = "كلمة المرور يجب أن تكون 6 أحرف على الأقل";
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "كلمات المرور غير متطابقة";
    if (!formData.agree) newErrors.agree = "يجب الموافقة على الشروط";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) setShowResult(true);
  };

  return (
    <div className="signup-page py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="signup-card">
              <div className="signup-header text-center mb-4">
                <i className="bi bi-person-circle fs-1 text-gold"></i>
                <h3 className="mt-2">إنشاء حساب جديد</h3>
                <p className="text-muted">انضم إلينا واستمتع بتجربة تسوق فريدة</p>
              </div>

              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">الاسم الكامل *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    className={`form-control ${errors.fullName ? 'is-invalid' : ''}`}
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="محمد أحمد"
                  />
                  {errors.fullName && <div className="invalid-feedback">{errors.fullName}</div>}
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
                  <label className="form-label">البريد الإلكتروني *</label>
                  <input 
                    type="email" 
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="example@email.com"
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label">المدينة</label>
                  <input 
                    type="text" 
                    name="city"
                    className="form-control"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="صنعاء"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">كلمة المرور *</label>
                  <input 
                    type="password" 
                    name="password"
                    className={`form-control ${errors.password ? 'is-invalid' : ''}`}
                    value={formData.password}
                    onChange={handleChange}
                  />
                  {errors.password && <div className="invalid-feedback">{errors.password}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label">تأكيد كلمة المرور *</label>
                  <input 
                    type="password" 
                    name="confirmPassword"
                    className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                  {errors.confirmPassword && <div className="invalid-feedback">{errors.confirmPassword}</div>}
                </div>

                <div className="col-12">
                  <div className="form-check">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      name="agree"
                      checked={formData.agree}
                      onChange={handleChange}
                      id="agreeCheck"
                    />
                    <label className="form-check-label" htmlFor="agreeCheck">
                      أوافق على <a href="#" className="text-gold">شروط الاستخدام</a> و <a href="#" className="text-gold">سياسة الخصوصية</a>
                    </label>
                    {errors.agree && <div className="text-danger small">{errors.agree}</div>}
                  </div>
                </div>

                <div className="col-12 text-center">
                  <button type="submit" className="btn btn-gold btn-lg px-5">
                    <i className="bi bi-person-plus me-2"></i>
                    إنشاء الحساب
                  </button>
                </div>
              </form>

              {showResult && (
                <div className="alert alert-success mt-4">
                  <h5><i className="bi bi-check-circle-fill me-2"></i>تم التسجيل بنجاح!</h5>
                  <hr />
                  <p className="mb-1"><strong>الاسم:</strong> {formData.fullName}</p>
                  <p className="mb-1"><strong>البريد:</strong> {formData.email}</p>
                  <p className="mb-1"><strong>المدينة:</strong> {formData.city}</p>
                  <p className="mb-0"><strong>الدولة:</strong> {formData.country}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;