import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { FooterSection } from "../../components/ui/FooterSection";
import { useCart } from "../../context/CartContext";
import "./CheckoutPage.css";

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const subtotal = getTotalPrice();
  const shipping = 0;
  const total = subtotal + shipping;

  const [formData, setFormData] = useState({
    firstName: "",
    companyName: "",
    streetAddress: "",
    apartment: "",
    city: "",
    phone: "",
    email: "",
    saveInfo: false,
  });

  const [paymentMethod, setPaymentMethod] = useState("cash");

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <Header />
        <div className="empty-cart">
          <p>Your cart is empty</p>
          <Link to="/" className="btn primary">
            Continue Shopping
          </Link>
        </div>
        <FooterSection />
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <TopBanner />
      <Navbar />

      <div className="checkout-container">
        <div className="breadcrumb">
          <Link to="/">Account</Link> / <Link to="/">My Account</Link> /{" "}
          <Link to="/">Product</Link> / <Link to="/cart">View Cart</Link> /{" "}
          <span>Checkout</span>
        </div>

        <h1 className="page-title">Billing Details</h1>

        <form onSubmit={handleSubmit} className="checkout-form">
          {/* Left - Billing Info */}
          <div className="billing-info">
            <div className="form-group">
              <label>
                First Name <span>*</span>
              </label>
              <input
                required
                value={formData.firstName}
                onChange={(e) =>
                  setFormData({ ...formData, firstName: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Company Name</label>
              <input
                value={formData.companyName}
                onChange={(e) =>
                  setFormData({ ...formData, companyName: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>
                Street Address <span>*</span>
              </label>
              <input
                required
                value={formData.streetAddress}
                onChange={(e) =>
                  setFormData({ ...formData, streetAddress: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>Apartment, floor, etc. (optional)</label>
              <input
                value={formData.apartment}
                onChange={(e) =>
                  setFormData({ ...formData, apartment: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>
                Town/City <span>*</span>
              </label>
              <input
                required
                value={formData.city}
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>
                Phone Number <span>*</span>
              </label>
              <input
                required
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label>
                Email Address <span>*</span>
              </label>
              <input
                required
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="saveInfo"
                checked={formData.saveInfo}
                onChange={(e) =>
                  setFormData({ ...formData, saveInfo: e.target.checked })
                }
              />
              <label htmlFor="saveInfo">
                Save this information for faster check-out next time
              </label>
            </div>
          </div>

          {/* Right - Order Summary */}
          <div className="order-summary">
            {items.map((item) => (
              <div key={item.id} className="order-item">
                <div className="item-left">
                  <img src={item.image} alt={item.title} />
                  <span>{item.title}</span>
                </div>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}

            <div className="totals">
              <div className="line">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="line">
                <span>Shipping:</span>
                <span>
                  {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="line total">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="payment-section">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Bank
              </label>

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={paymentMethod === "cash"}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                Cash on delivery
              </label>
            </div>

            <div className="coupon">
              <input placeholder="Coupon Code" />
              <button type="button" className="btn primary">
                Apply Coupon
              </button>
            </div>

            <button type="submit" className="btn primary">
              Place Order
            </button>
          </div>
        </form>
      </div>

      <FooterSection />
    </div>
  );
}
