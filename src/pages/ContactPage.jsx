import { useState } from 'react';
import { FormInput } from '../components/common/FormInput.jsx';
import { useNotification } from '../context/NotificationContext.jsx';
import { validateContactForm } from '../utils/validation.js';

export function ContactPage() {
  const { success, error: notifyError } = useNotification();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      notifyError('Please fix the highlighted fields in the contact form.');
      return;
    }

    setSubmitted(true);
    setFormData({ fullName: '', email: '', subject: '', message: '' });
    success('Your message has been sent! Our support team has received your inquiry.');
  };

  return (
    <>
      <section className="mercora-page-header">
        <div className="container">
          <h1 className="mercora-page-title">Contact Us</h1>
          <p className="mercora-page-subtitle">
            Have a question about an order or product? Send us a message below.
          </p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4 g-lg-5 align-items-start">
            <div className="col-12 col-lg-7">
              <div className="mercora-surface p-4 p-md-5">
                <h2 className="h5 fw-bold mb-1">Send a Message</h2>
                <p className="small text-secondary mb-4">
                  Fill out the form below and our support team will get back to you.
                  Messages are stored locally in this browser.
                </p>

                {submitted && (
                  <div className="alert alert-success small" role="status">
                    Thank you for contacting Mercora. We have recorded your message.
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <FormInput
                        id="contact-name"
                        label="Full Name"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        error={errors.fullName}
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <FormInput
                        id="contact-email"
                        label="Email Address"
                        type="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        error={errors.email}
                      />
                    </div>

                    <div className="col-12">
                      <FormInput
                        id="contact-subject"
                        label="Subject"
                        placeholder="How can we help?"
                        value={formData.subject}
                        onChange={(e) => handleChange('subject', e.target.value)}
                        error={errors.subject}
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="contact-message" className="mercora-label">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows="5"
                        className={`mercora-textarea ${errors.message ? 'is-invalid' : ''}`}
                        placeholder="Share details about your question or feedback..."
                        value={formData.message}
                        onChange={(e) => handleChange('message', e.target.value)}
                      />
                      {errors.message && (
                        <span className="mercora-field-error">{errors.message}</span>
                      )}
                    </div>

                    <div className="col-12 pt-2">
                      <button type="submit" className="btn-mercora-primary">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-12 col-lg-5">
              <div className="mercora-surface p-4">
                <h2 className="h5 fw-bold mb-3">Support Details</h2>
                <dl className="mb-0">
                  <dt className="small text-secondary fw-medium">Email</dt>
                  <dd className="mb-3">
                    <a
                      href="mailto:support@mercora.com"
                      className="fw-semibold text-decoration-none mercora-link-primary"
                    >
                      support@mercora.com
                    </a>
                  </dd>
                  <dt className="small text-secondary fw-medium">Department</dt>
                  <dd className="mb-3 fw-semibold">Customer Support</dd>
                  <dt className="small text-secondary fw-medium">Location</dt>
                  <dd className="mb-0 fw-semibold">India</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
