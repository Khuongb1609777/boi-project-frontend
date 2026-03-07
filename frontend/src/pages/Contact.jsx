import React from 'react';
import { Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
    return (
        <div className="page-container container">
            <h2 className="section-title">Say Hello! 👋</h2>

            <div className="contact-layout">
                <div className="contact-info">
                    <h3>We'd Love to Hear From You</h3>
                    <p className="contact-desc">
                        Whether you have a question about our cute finds, need help with an order, or just want to chat about your favorite aesthetic, we're here for you!
                    </p>

                    <div className="contact-card">
                        <Mail className="contact-icon" />
                        <div>
                            <h4>Email Us</h4>
                            <p>hello@boishop.com</p>
                        </div>
                    </div>

                    <div className="contact-card">
                        <MapPin className="contact-icon" />
                        <div>
                            <h4>Visit Us</h4>
                            <p>123 Sweet Avenue, Cloud City, CC 90210</p>
                        </div>
                    </div>
                </div>

                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" placeholder="Your cute name" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" placeholder="you@example.com" />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea rows="5" placeholder="How can we help?"></textarea>
                    </div>
                    <button className="btn-primary flex-btn">
                        Send Message <Send size={18} />
                    </button>
                </form>
            </div>

            <style jsx="true">{`
        .contact-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-top: 3rem;
        }

        .contact-desc {
          font-size: 1.15rem;
          color: var(--color-text-secondary);
          margin-bottom: 3rem;
          line-height: 1.7;
        }

        .contact-info h3 {
          font-size: 2rem;
          color: var(--color-accent-primary);
          margin-bottom: 1.5rem;
        }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 20px;
          background: white;
          padding: 1.5rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          box-shadow: 0 4px 15px rgba(253, 198, 208, 0.15);
          border: 1px solid var(--border-light);
          transition: transform 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-5px);
        }

        .contact-icon {
          color: var(--color-accent-primary);
          background: var(--color-bg-primary);
          padding: 10px;
          border-radius: 50%;
          width: 50px;
          height: 50px;
        }

        .contact-card h4 {
          margin-bottom: 0.2rem;
          font-size: 1.1rem;
        }
        
        .contact-card p {
          color: var(--color-text-secondary);
        }

        .contact-form {
          background: white;
          padding: 3rem;
          border-radius: var(--radius-lg);
          box-shadow: 0 10px 40px rgba(253, 198, 208, 0.2);
          border: 1px solid var(--border-light);
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 700;
          color: var(--color-text-secondary);
        }

        .form-group input, 
        .form-group textarea {
          width: 100%;
          padding: 1rem 1.5rem;
          border: 2px solid var(--border-light);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.3s ease;
          background: #fafafa;
        }

        .form-group input:focus, 
        .form-group textarea:focus {
          outline: none;
          border-color: var(--color-accent-primary);
          background: white;
        }

        .flex-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          justify-content: center;
        }

        @media (max-width: 850px) {
          .contact-layout {
            grid-template-columns: 1fr;
          }
          .contact-form {
            padding: 2rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Contact;
