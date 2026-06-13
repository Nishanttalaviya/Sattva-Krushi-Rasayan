import React, { useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle } from 'lucide-react';
import axios from 'axios';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/contact', form);
      setSuccess(true);
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setError('Failed to send message. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-950 to-green-800 py-16 mb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-lime-400 text-sm font-body font-medium uppercase tracking-wider">Get In Touch</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mt-2 mb-4">Contact Us</h1>
          <p className="text-green-200 font-body max-w-xl mx-auto">Have questions about our products or want to become a distributor? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
            </div>
            {[
              { icon: <MapPin size={20} className="text-green-700" />, title: 'Our Address', lines: ['Plot No. 82, Udhyog Nagar,', 'Navagam, Kamrej, Surat-394185', 'Gujarat, India'] },
              { icon: <Phone size={20} className="text-green-700" />, title: 'Phone', lines: ['+91 98249 00081'] },
              { icon: <Mail size={20} className="text-green-700" />, title: 'Email', lines: ['info@sattvakrushirasayan.com'] },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">{item.icon}</div>
                <div>
                  <h3 className="font-body font-semibold text-gray-900 text-sm mb-1">{item.title}</h3>
                  {item.lines.map(line => <p key={line} className="text-gray-500 text-sm font-body">{line}</p>)}
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm h-52">
              <iframe
                src="https://maps.google.com/maps?q=Udhyog+Nagar+Navagam+Kamrej+Surat&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
                referrerPolicy="no-referrer-when-downgrade" title="Sattva Krushi Location" />
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="font-display text-2xl font-bold text-gray-900 mb-8">Send us a Message</h2>

            {success ? (
              <div className="text-center py-16">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-green-600" />
                </div>
                <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">Message Sent!</h3>
                <p className="text-gray-500 font-body mb-6">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSuccess(false)} className="text-green-700 font-body text-sm hover:underline">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-body mb-1.5">Full Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} required
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Your full name" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-body mb-1.5">Phone Number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-green-500"
                      placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-body mb-1.5">Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-body mb-1.5">Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-green-500 bg-white">
                    <option value="">Select a subject</option>
                    <option value="product">Product Inquiry</option>
                    <option value="distributor">Become a Distributor</option>
                    <option value="support">Technical Support</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-body mb-1.5">Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} required rows={5}
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-body focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                    placeholder="Tell us how we can help..." />
                </div>
                {error && <p className="text-red-500 text-sm font-body">{error}</p>}
                <button type="submit" disabled={loading}
                  className="w-full bg-green-700 text-white py-3.5 rounded-xl font-body font-medium hover:bg-green-600 transition-all flex items-center justify-center gap-2 disabled:opacity-60">
                  {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
