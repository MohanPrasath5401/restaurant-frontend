import React, { useState } from 'react';
import { submitContactForm } from '../api/contactApi';
import '../styles/ContactPage.css'; // We'll add a small CSS file for animations

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [responseMsg, setResponseMsg] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false); // To handle button loading state

  const { name, email, message } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    // Clear feedback messages when the user starts typing again for a better UX
    setError('');
    setResponseMsg('');
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResponseMsg('');
    setIsSubmitting(true);

    try {
      const response = await submitContactForm(formData);
      setResponseMsg(response.message || 'Message sent successfully! We will get back to you shortly.');
      setFormData({ name: '', email: '', message: '' }); // Clear the form on success
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    // Using the main container class from your stylesheet and adding an animation
    <div className="contact-container animation-fade-in">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4" style={{ fontFamily: 'Georgia, serif' }}>Get in Touch</h2>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          We'd love to hear from you. Whether it's a question, feedback, or a reservation inquiry, we're here to help.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        
        {/* --- Contact Form Section --- */}
        {/* We use the .contact-form class for consistent styling */}
        <div className="contact-form-card">
          <form onSubmit={onSubmit}>
            {responseMsg && <div className="success-message">{responseMsg}</div>}
            {error && <div className="error-message">{error}</div>}

            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" value={name} onChange={onChange} placeholder="John Doe" required />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" value={email} onChange={onChange} placeholder="you@example.com" required />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea id="message" name="message" value={message} onChange={onChange} placeholder="Let us know how we can help..." required rows="6"></textarea>
            </div>
            
            <button type="submit" disabled={isSubmitting} className="w-full">
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
        
        {/* --- Contact Information Section --- */}
        <div className="contact-info-card">
           <h3 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-4">Our Information</h3>
           <div className="space-y-6 text-gray-600">
              <div className="flex items-start gap-4">
                 <span className="text-orange-500 text-2xl mt-1">📍</span>
                 <div>
                    <h4 className="font-semibold text-gray-800">Our Address</h4>
                    <p>123 Culinary Lane, Foodie City, FC 45678</p>
                 </div>
              </div>
              <div className="flex items-start gap-4">
                 <span className="text-orange-500 text-2xl mt-1">✉️</span>
                 <div>
                    <h4 className="font-semibold text-gray-800">Email Us</h4>
                    <p>contact@delizioso.com</p>
                 </div>
              </div>
              <div className="flex items-start gap-4">
                 <span className="text-orange-500 text-2xl mt-1">📞</span>
                 <div>
                    <h4 className="font-semibold text-gray-800">Call Us</h4>
                    <p>+1 (234) 567-8900</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;