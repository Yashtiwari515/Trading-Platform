import React from "react";

function Stats() {
  return (
    <section className="stats-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row align-items-center justify-content-center mx-0">
        {/* Left Text */}
        <div className="col-12 col-md-5 mt-4 text-center text-md-start">
          <h2 className="fw-semibold mb-5">Trust with confidence</h2>

          <h5 className="fw-semibold mb-2">Customer-first always</h5>
          <p className="fs-6 fs-md-5 mb-4" style={{ lineHeight: "1.8" }}>
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores
            of equity investments, making us India's largest broker;
            contributing to 15% of daily retail exchange volumes in India.
          </p>

          <h5 className="fw-semibold mb-2">No spam or gimmicks</h5>
          <p className="fs-6 fs-md-5 mb-4" style={{ lineHeight: "1.8" }}>
            No gimmicks, spam, "gamification", or annoying push notifications.
            High-quality apps that you use at your pace, the way you like. Our
            philosophies.
          </p>

          <h5 className="fw-semibold mb-2">The Zerodha universe</h5>
          <p className="fs-6 fs-md-5 mb-4" style={{ lineHeight: "1.8" }}>
            Not just an app, but a whole ecosystem. Our investments in 30+
            fintech startups offer you tailored services specific to your needs.
          </p>

          <h5 className="fw-semibold mb-2">Do better with money</h5>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            With initiatives like Nudge and Kill Switch, we don't just
            facilitate transactions, but actively help you do better with your
            money.
          </p>
        </div>

        <div className="col-md-2"></div>

        {/* Right Image */}
        <div className="col-12 col-md-5 text-center mt-5 mt-md-0">
          <img
            src="media/images/ecosystem.png"
            alt="Zerodha Ecosystem"
            className="img-fluid rounded shadow-sm"
            style={{ maxWidth: "500px", width: "90%" }}
          />
        </div>
      </div>
    </section>
  );
}

export default Stats;
