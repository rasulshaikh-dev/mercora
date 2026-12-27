/**
 * Native JavaScript form validation helpers for auth, checkout, reviews, and contact.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\-\s()]{8,15}$/;
const PINCODE_PATTERN = /^[0-9A-Za-z\s-]{4,10}$/;

export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_PATTERN.test(email.trim());
}

export function validateLoginForm(values) {
  const errors = {};
  const email = (values?.email ?? '').trim();
  const password = values?.password ?? '';

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validateRegisterForm(values) {
  const errors = {};
  const fullName = (values?.fullName ?? '').trim();
  const email = (values?.email ?? '').trim();
  const password = values?.password ?? '';
  const confirmPassword = values?.confirmPassword ?? '';

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function validateCheckoutForm(values) {
  const errors = {};
  const fullName = (values?.fullName ?? '').trim();
  const email = (values?.email ?? '').trim();
  const phone = (values?.phone ?? '').trim();
  const address = (values?.address ?? '').trim();
  const city = (values?.city ?? '').trim();
  const state = (values?.state ?? '').trim();
  const pincode = (values?.pincode ?? '').trim();
  const paymentMethod = values?.paymentMethod ?? '';

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (!PHONE_PATTERN.test(phone)) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!address || address.length < 6) {
    errors.address = 'Please enter your complete delivery address.';
  }
  if (!city) {
    errors.city = 'City is required.';
  }
  if (!state) {
    errors.state = 'State is required.';
  }
  if (!pincode) {
    errors.pincode = 'Pincode / postal code is required.';
  } else if (!PINCODE_PATTERN.test(pincode)) {
    errors.pincode = 'Please enter a valid pincode.';
  }
  if (paymentMethod !== 'cod' && paymentMethod !== 'card') {
    errors.paymentMethod = 'Please select a payment method.';
  }

  if (paymentMethod === 'card') {
    const cardNumberDigits = (values?.cardNumber ?? '').replace(/\D/g, '');
    const cardExpiry = (values?.cardExpiry ?? '').trim();
    const cardCvv = (values?.cardCvv ?? '').trim();

    if (cardNumberDigits.length !== 16) {
      errors.cardNumber = 'Enter a 16-digit card number.';
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
      errors.cardExpiry = 'Use MM/YY format.';
    }
    if (!/^\d{3,4}$/.test(cardCvv)) {
      errors.cardCvv = 'Enter a 3 or 4 digit security code (CVV).';
    }
  }

  return errors;
}

export function validateReviewForm(values) {
  const errors = {};
  const rating = Number(values?.rating ?? 0);
  const author = (values?.author ?? '').trim();
  const comment = (values?.comment ?? '').trim();

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Please select a rating from 1 to 5 stars.';
  }
  if (!author || author.length < 2) {
    errors.author = 'Please enter your name.';
  }
  if (!comment || comment.length < 8) {
    errors.comment = 'Please write at least 8 characters for your review.';
  }

  return errors;
}

export function validateContactForm(values) {
  const errors = {};
  const fullName = (values?.fullName ?? '').trim();
  const email = (values?.email ?? '').trim();
  const subject = (values?.subject ?? '').trim();
  const message = (values?.message ?? '').trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Full name is required.';
  }
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!isValidEmail(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!subject || subject.length < 3) {
    errors.subject = 'Please enter a subject.';
  }
  if (!message || message.length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}
