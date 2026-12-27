import assert from 'node:assert/strict';
import test from 'node:test';
import {
  validateCheckoutForm,
  validateContactForm,
  validateLoginForm,
  validateRegisterForm,
  validateReviewForm,
} from './validation.js';

test('validateLoginForm catches invalid email and short password', () => {
  const errs = validateLoginForm({ email: 'bad', password: '123' });
  assert.ok(errs.email);
  assert.ok(errs.password);
  assert.deepEqual(
    validateLoginForm({ email: 'alex@example.com', password: 'secret' }),
    {}
  );
});

test('validateRegisterForm verifies confirm password matching', () => {
  const errs = validateRegisterForm({
    fullName: 'A',
    email: 'alex@example.com',
    password: 'password123',
    confirmPassword: 'different',
  });
  assert.ok(errs.fullName);
  assert.ok(errs.confirmPassword);
  assert.deepEqual(
    validateRegisterForm({
      fullName: 'Alex Patel',
      email: 'alex@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    }),
    {}
  );
});

test('validateCheckoutForm validates address fields and card details', () => {
  const baseValid = {
    fullName: 'Alex Patel',
    email: 'alex@example.com',
    phone: '+91 9876543210',
    address: '42 MG Road, Suite 3',
    city: 'Mumbai',
    state: 'Maharashtra',
    pincode: '400001',
    paymentMethod: 'cod',
  };
  assert.deepEqual(validateCheckoutForm(baseValid), {});

  const cardMissing = validateCheckoutForm({ ...baseValid, paymentMethod: 'card' });
  assert.ok(cardMissing.cardNumber);
  assert.ok(cardMissing.cardExpiry);
  assert.ok(cardMissing.cardCvv);

  const cardValid = validateCheckoutForm({
    ...baseValid,
    paymentMethod: 'card',
    cardNumber: '4242 4242 4242 4242',
    cardExpiry: '12/28',
    cardCvv: '123',
  });
  assert.deepEqual(cardValid, {});
});

test('validateReviewForm checks rating bounds and minimum text length', () => {
  const errs = validateReviewForm({ rating: 0, author: 'A', comment: 'Short' });
  assert.ok(errs.rating);
  assert.ok(errs.author);
  assert.ok(errs.comment);
  assert.deepEqual(
    validateReviewForm({
      rating: 5,
      author: 'Priya',
      comment: 'Solid build quality and fast shipping.',
    }),
    {}
  );
});

test('validateContactForm validates all required fields', () => {
  const errs = validateContactForm({
    fullName: '',
    email: 'invalid',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.ok(errs.fullName);
  assert.ok(errs.email);
  assert.ok(errs.subject);
  assert.ok(errs.message);
  assert.deepEqual(
    validateContactForm({
      fullName: 'Priya Nair',
      email: 'priya@example.com',
      subject: 'Order Question',
      message: 'Could you share the expected delivery timeline?',
    }),
    {}
  );
});
