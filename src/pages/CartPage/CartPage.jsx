import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Trash2, ChevronUp, ChevronDown } from "lucide-react";
import { Navbar } from "../../components/ui/Navbar";
import { TopBanner } from "../../components/ui/TopBanner";
import { FooterSection } from "../../components/ui/FooterSection";
import { useCart } from "../../context/CartContext";
import "./CartPage.css";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const navigate = useNavigate();
  const subtotal = getTotalPrice();
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="cart-page">
      <TopBanner />
      <Navbar />

      <div className="cart-container">
        <div className="breadcrumb">
          <Link to="/">Home</Link> / <span>Cart</span>
        </div>

        {items.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <Link to="/" className="btn main-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Subtotal</span>
            </div>

            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-product">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="delete-btn"
                    >
                      <Trash2 size={18} />
                    </button>
                    <img src={item.image} alt={item.title} />
                    <span>{item.title}</span>
                  </div>

                  <div className="price">${item.price.toFixed(2)}</div>

                  <div className="quantity">
                    <span>{item.quantity.toString().padStart(2, "0")}</span>
                    <div className="quantity-buttons">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <ChevronUp size={14} />
                      </button>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <ChevronDown size={14} />
                      </button>
                    </div>
                  </div>

                  <div className="subtotal">
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-actions">
              <Link to="/" className="btn outline">
                Return To Shop
              </Link>
              <button className="btn outline">Update Cart</button>
            </div>

            <div className="cart-bottom">
              <div className="coupon-section">
                <input type="text" placeholder="Coupon Code" />
                <button className="btn main-btn">Apply Coupon</button>
              </div>

              <div className="cart-total">
                <h3>Cart Total</h3>
                <div className="total-row">
                  <span>Subtotal:</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Shipping:</span>
                  <span>
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="total-row total">
                  <span>Total:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => navigate("/checkout")}
                  className="btn main-btn full"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      <FooterSection />
    </div>
  );
}
