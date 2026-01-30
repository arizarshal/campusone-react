import "./Contact.css";

export default function Contact({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        {/* Close button */}
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>

        <h2>Yes, I am Interested!</h2>
        <p className="subtitle">
          Fill your details for a customized quote
        </p>

        <form className="contact-form">
          <input type="text" placeholder="Name*" />
          <input type="email" placeholder="Email*" />

          <div className="phone-input">
            <span>+91</span>
            <input type="tel" placeholder="Phone*" />
          </div>

          <div className="row">
            <input type="text" placeholder="Type Of Space" />
            <input type="text" placeholder="Select City*" />
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>

        <div className="expert">
          <img
            src="https://i.pravatar.cc/80"
            alt="expert"
          />
          <div>
            <p>Connect with our space expert</p>
            <strong>hello@cofynd.com</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
