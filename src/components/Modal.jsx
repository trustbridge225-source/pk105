import { useState } from "react";

const Modal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interestedIn: ""
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = `Interested in Prateek Canary luxury residences\nName: ${formData.name}\nPhone: ${formData.phone}\nInterested In: ${formData.interestedIn}`;

    const whatsappUrl = `https://wa.me/917303975006?text=${encodeURIComponent(data)}`;

    window.open(whatsappUrl, "_blank");

    alert("Thank you! Our luxury consultant will contact you shortly.");
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>

        <h2 className="serif" style={{ marginBottom: "10px", color: "var(--primary-color)" }}>
          Express Your Interest
        </h2>

        <p style={{ color: "var(--text-muted)", marginBottom: "30px", fontSize: "0.9rem" }}>
          Schedule a private presentation with our luxury living advisors.
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="+91"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Interested In</label>
            <select
              name="interestedIn"
              required
              className="select-option"
              value={formData.interestedIn}
              onChange={handleChange}
            >
              <option value="">Select Configuration</option>
              <option value="3bhk">3 BHK Premium</option>
              <option value="4bhk">4 BHK Ultra Luxury</option>
              <option value="penthouse">Duplex Penthouse</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn-primary"
            style={{ width: "100%", marginTop: "10px" }}
          >
            Book Site Visit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;