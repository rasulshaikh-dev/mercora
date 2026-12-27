import { useState } from 'react';
import { EmptyState } from '../components/common/EmptyState.jsx';
import { FormInput } from '../components/common/FormInput.jsx';
import { Link } from '../components/common/Link.jsx';
import { CartIcon } from '../components/ui/Icons.jsx';
import { ProductImage } from '../components/ui/ProductImage.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { useOrders } from '../context/OrdersContext.jsx';
import { useRouter } from '../routes/RouterContext.jsx';
import { formatPrice } from '../utils/formatPrice.js';
import { validateCheckoutForm } from '../utils/validation.js';

export function CheckoutPage() {
  const { user } = useAuth();
  const { items, itemCount, subtotal, total, clearCart } = useCart();
  const { placeOrder } = useOrders();
  const { navigate } = useRouter();
  const { success, error: notifyError } = useNotification();

  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
  });
  const [errors, setErrors] = useState({});

  if (items.length === 0) {
    return (
      <>
        <section className="mercora-page-header">
          <div className="container">
            <h1 className="mercora-page-title">Checkout</h1>
            <p className="mercora-page-subtitle">
              Add items to your cart before proceeding to checkout.
            </p>
          </div>
        </section>
        <section className="py-5">
          <div className="container">
            <EmptyState
              icon={<CartIcon size={26} />}
              title="No items to check out"
              description="Your cart is empty. Browse our products to begin your order."
              action={
                <Link to="/products" className="btn-mercora-primary">
                  Shop Products
                </Link>
              }
            />
          </div>
        </section>
      </>
    );
  }

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateCheckoutForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      notifyError('Please review the highlighted checkout fields.');
      return;
    }

    const order = placeOrder({
      customer: formData,
      items,
      subtotal,
      total,
      paymentMethod: formData.paymentMethod,
    });

    clearCart();
    success(`Order ${order.orderNumber} placed successfully!`);
    navigate(`/order-success/${encodeURIComponent(order.orderNumber)}`, {
      replace: true,
    });
  };

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">Checkout</h1>
          <p className="mercora-page-subtitle">
            Review your delivery details and confirm your order. Online payment processing is not connected; no real charge is made.
          </p>
        </div>
      </section>

      <section className="py-4 py-md-5">
        <div className="container">
          <form onSubmit={handleSubmit} noValidate>
            <div className="row g-4 align-items-start">
              <div className="col-12 col-lg-7">
                <div className="mercora-surface p-4 mb-4">
                  <h2 className="h5 fw-bold mb-3">Delivery Details</h2>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <FormInput
                        id="checkout-name"
                        label="Full Name"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        error={errors.fullName}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <FormInput
                        id="checkout-email"
                        label="Email Address"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        error={errors.email}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <FormInput
                        id="checkout-phone"
                        label="Phone Number"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        error={errors.phone}
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="checkout-address" className="mercora-label">
                        Address
                      </label>
                      <textarea
                        id="checkout-address"
                        rows="3"
                        className={`mercora-textarea ${errors.address ? 'is-invalid' : ''}`}
                        placeholder="House / Flat number, street, landmark"
                        value={formData.address}
                        onChange={(e) => handleChange('address', e.target.value)}
                      />
                      {errors.address && (
                        <span className="mercora-field-error">{errors.address}</span>
                      )}
                    </div>

                    <div className="col-12 col-md-4">
                      <FormInput
                        id="checkout-city"
                        label="City"
                        value={formData.city}
                        onChange={(e) => handleChange('city', e.target.value)}
                        error={errors.city}
                      />
                    </div>

                    <div className="col-12 col-md-4">
                      <FormInput
                        id="checkout-state"
                        label="State"
                        value={formData.state}
                        onChange={(e) => handleChange('state', e.target.value)}
                        error={errors.state}
                      />
                    </div>

                    <div className="col-12 col-md-4">
                      <FormInput
                        id="checkout-pincode"
                        label="Pincode"
                        value={formData.pincode}
                        onChange={(e) => handleChange('pincode', e.target.value)}
                        error={errors.pincode}
                      />
                    </div>
                  </div>
                </div>

                <div className="mercora-surface p-4">
                  <h2 className="h5 fw-bold mb-1">Payment Method</h2>
                  <p className="small text-secondary mb-3">
                    Select your preferred payment option below. Online card processing is unavailable; no actual charge is made.
                  </p>

                  <div className="d-flex flex-column gap-3">
                    <label
                      className={`mercora-payment-option ${
                        formData.paymentMethod === 'cod' ? 'active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={() => handleChange('paymentMethod', 'cod')}
                        className="mt-1"
                      />
                      <span>
                        <strong className="d-block">Cash on Delivery</strong>
                        <span className="small text-secondary">
                          Pay in cash upon delivery of your order.
                        </span>
                      </span>
                    </label>

                    <label
                      className={`mercora-payment-option ${
                        formData.paymentMethod === 'card' ? 'active' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={formData.paymentMethod === 'card'}
                        onChange={() => handleChange('paymentMethod', 'card')}
                        className="mt-1"
                      />
                      <span>
                        <strong className="d-block">Card Payment</strong>
                        <span className="small text-secondary">
                          Payment gateway is not connected. No real card is charged — do not enter real card details.
                        </span>
                      </span>
                    </label>
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <div className="row g-3 mt-2 pt-3 border-top">
                      <div className="col-12">
                        <FormInput
                          id="card-number"
                          label="Card Number (16 digits)"
                          inputMode="numeric"
                          placeholder="4242 4242 4242 4242"
                          value={formData.cardNumber}
                          onChange={(e) => handleChange('cardNumber', e.target.value)}
                          error={errors.cardNumber}
                        />
                      </div>
                      <div className="col-6">
                        <FormInput
                          id="card-expiry"
                          label="Expiry (MM/YY)"
                          placeholder="12/28"
                          value={formData.cardExpiry}
                          onChange={(e) => handleChange('cardExpiry', e.target.value)}
                          error={errors.cardExpiry}
                        />
                      </div>
                      <div className="col-6">
                        <FormInput
                          id="card-cvv"
                          label="CVV"
                          inputMode="numeric"
                          placeholder="123"
                          value={formData.cardCvv}
                          onChange={(e) => handleChange('cardCvv', e.target.value)}
                          error={errors.cardCvv}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="col-12 col-lg-5">
                <div className="mercora-surface p-4">
                  <h2 className="h5 fw-bold mb-3 tabular-nums">
                    Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
                  </h2>

                  <div className="d-flex flex-column gap-3 mb-4">
                    {items.map((item) => (
                      <div key={item.id} className="d-flex gap-3 align-items-center">
                        <div className="mercora-thumb-sm mercora-thumb-checkout">
                          <ProductImage src={item.thumbnail} alt={item.title} />
                        </div>
                        <div className="flex-grow-1 min-w-0">
                          <div className="small fw-semibold text-truncate">{item.title}</div>
                          <div className="small text-secondary tabular-nums">
                            Qty: {item.quantity} × {formatPrice(item.price)}
                          </div>
                        </div>
                        <div className="small fw-bold tabular-nums text-nowrap">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-top pt-3 mb-2 d-flex justify-content-between small">
                    <span className="text-secondary">Subtotal</span>
                    <span className="fw-semibold tabular-nums">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="mb-3 d-flex justify-content-between small">
                    <span className="text-secondary">Shipping</span>
                    <span className="fw-semibold mercora-text-success">
                      Free
                    </span>
                  </div>
                  <div className="border-top pt-3 mb-4 d-flex justify-content-between align-items-baseline">
                    <span className="fw-bold">Total</span>
                    <span className="fs-5 fw-bold tabular-nums mercora-text-navy">
                      {formatPrice(total)}
                    </span>
                  </div>

                  <button type="submit" className="btn-mercora-primary w-100">
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
