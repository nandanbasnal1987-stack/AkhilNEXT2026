
'use client';

import React, { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";

function TalkToExpertModal({ show, onClose, product = "" }) {
  const formRef = useRef(null);

  // Detect product from current website URL
  const detectProduct = () => {
    if (typeof window === "undefined") return "";

    const path = window.location.pathname.toLowerCase();

    const productRoutes = [
      {
        keywords: ["augastamclinic", "augastam-clinic", "augastam-clinics"],
        product: "Augastam Clinic",
      },
      {
        keywords: ["augastamemr", "augastam-emr"],
        product: "Augastam EMR",
      },
      {
        keywords: ["miraclelis", "miracle-lis"],
        product: "Miracle LIS",
      },
      {
        keywords: ["miracleris", "miracle-ris"],
        product: "Miracle RIS",
      },
      {
        keywords: ["miraclehmis", "miracle-hmis"],
        product: "Miracle HMIS",
      },
      {
        keywords: ["miracleoncloud", "miracle-on-cloud", "miracleone"],
        product: "Miracle on Cloud",
      },
      {
        keywords: ["miraclehealthhome", "miracle-health-home"],
        product: "Miracle Health@Home",
      },
      {
        keywords: ["mobilitysolution", "mobility-solution"],
        product: "Mobility Solution",
      },
    ];

    const matchedRoute = productRoutes.find((item) =>
      item.keywords.some((keyword) => path.includes(keyword))
    );

    return matchedRoute?.product || "";
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    hospital: "",
    product: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // Automatically select product when modal opens
  useEffect(() => {
    if (show) {
      const detectedProduct = product || detectProduct();

      setFormData((prev) => ({
        ...prev,
        product: detectedProduct,
      }));

      setErrors({});
      setStatus("");
      setSubmitted(false);
    }
  }, [show, product]);

  // Handle body scroll
  useEffect(() => {
    document.body.style.overflow = show ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [show]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  // Form validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Required";
    if (!formData.email.trim()) newErrors.email = "Required";
    if (!formData.phone.trim()) newErrors.phone = "Required";
    if (!formData.hospital.trim()) newErrors.hospital = "Required";
    if (!formData.product.trim()) newErrors.product = "Required";
    if (!formData.message.trim()) newErrors.message = "Required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form through EmailJS
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validate()) return;

    setLoading(true);

    emailjs
      .sendForm(
        "service_rjdaw98",
        "template_t5lcfaj",
        formRef.current,
        "1jS0s7rCMLTiVJWK3"
      )
      .then(
        (result) => {
          console.log("Email sent successfully:", result.text);

          setLoading(false);
          setStatus("success");

          setFormData({
            name: "",
            email: "",
            phone: "",
            hospital: "",
            product: "",
            message: "",
          });

          setErrors({});
          setSubmitted(false);

          setTimeout(() => {
            setStatus("");
            onClose();
          }, 1500);
        },
        (error) => {
          console.log("Email error:", error.text);

          setLoading(false);
          setStatus("error");
        }
      );
  };

  const starStyle = (field) => ({
    color: submitted && errors[field] ? "red" : "#000",
  });

  if (!show) return null;

  return (
    <div
      className="getTouch"
      onClick={onClose}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundColor: "rgba(0,0,0,0.6)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          padding: "32px",
          borderRadius: "10px",
          width: "800px",
          maxWidth: "90%",
          position: "relative",
        }}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            right: 15,
            border: "none",
            background: "none",
            fontSize: "28px",
            cursor: "pointer",
          }}
        >
          ×
        </button>

        <h3 className="mb-2">Get In Touch with Us!</h3>

        {/* Success Message */}
        {status === "success" && (
          <div className="alert alert-success">
            Thank you! We will contact you shortly.
          </div>
        )}

        {/* Error Message */}
        {status === "error" && (
          <div className="alert alert-danger">
            Something went wrong. Try again.
          </div>
        )}

        <form ref={formRef} onSubmit={handleSubmit}>
          <div className="row">

            {/* Full Name */}
            <div className="col-6 mt-2">
              <label className="fw-bold">
                Full Name <span style={starStyle("name")}>*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`form-control ${
                  errors.name ? "is-invalid" : ""
                }`}
              />
            </div>

            {/* Email */}
            <div className="col-6 mt-2">
              <label className="fw-bold">
                Email Address <span style={starStyle("email")}>*</span>
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`form-control ${
                  errors.email ? "is-invalid" : ""
                }`}
              />
            </div>

            {/* Phone */}
            <div className="col-6 mt-3">
              <label className="fw-bold">
                Phone Number <span style={starStyle("phone")}>*</span>
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className={`form-control ${
                  errors.phone ? "is-invalid" : ""
                }`}
              />
            </div>

            {/* Hospital */}
            <div className="col-6 mt-3">
              <label className="fw-bold">
                Hospital/Clinic Name{" "}
                <span style={starStyle("hospital")}>*</span>
              </label>

              <input
                type="text"
                name="hospital"
                value={formData.hospital}
                onChange={handleChange}
                className={`form-control ${
                  errors.hospital ? "is-invalid" : ""
                }`}
              />
            </div>

            {/* Product Dropdown */}
            
<div className="col-12 mt-3">
  <label className="fw-bold">
    Select Product <span style={starStyle("product")}>*</span>
  </label>

  <select
    name="product"
    value={formData.product}
    onChange={handleChange}
    className={`form-control ${errors.product ? "is-invalid" : ""}`}
    required
  >
    <option value="">-- Select a product --</option>

    {[
      "Miracle HMIS",
      "Miracle on Cloud",
      "Miracle LIS",
      "Miracle RIS",
      "Miracle Health@Home",
      "Augastam Clinic",
      "Augastam EMR",
      "Mobility Solution",
    ].map((item) => (
      <option
        key={item}
        value={item}
        disabled={formData.product !== "" && formData.product !== item}
      >
        {item}
      </option>
    ))}
  </select>
</div>


            {/* Message */}
            <div className="col-12 mt-3">
              <label className="fw-bold">
                What are you looking for?{" "}
                <span style={starStyle("message")}>*</span>
              </label>

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={`form-control ${
                  errors.message ? "is-invalid" : ""
                }`}
                rows="4"
              />
            </div>

            {/* Footer */}
            <div
              className="col-8 mt-3"
              style={{ fontSize: "14px" }}
            >
              * Our experts will connect with you within 24 hours.
            </div>

            <div className="col-4 mt-3 text-end">
              <button
                type="submit"
                className="signup-btn"
                disabled={loading}
              >
                {loading ? "Sending..." : "Submit"}
              </button>
            </div>

          </div>
        </form>
      </div>
    </div>
  );
}

export default TalkToExpertModal;
