import React from "react";

function Education() {
  return (
    <section className="education-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row align-items-center justify-content-center mx-0">
        {/* Left Image */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src="media/images/education.svg"
            alt="Education Illustration"
            className="img-fluid"
            style={{ maxWidth: "400px", width: "85%" }}
          />
        </div>

        {/* Right Text */}
        <div className="col-12 col-md-6 mt-4 mt-md-0 text-center text-md-start">
          <h2 className="fw-semibold mb-4">Free and open market education</h2>

          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a
            href="#"
            className="text-decoration-none fw-semibold text-primary"
            style={{ fontSize: "1.1rem" }}
          >
            Varsity <i className="fa-solid fa-arrow-right-long"></i>
          </a>

          <p className="fs-6 fs-md-5 mt-5" style={{ lineHeight: "1.8" }}>
            TradingQ&A, the most active trading and investment community in
            India for all your market-related queries.
          </p>

          <a
            href="#"
            className="text-decoration-none fw-semibold text-primary"
            style={{ fontSize: "1.1rem" }}
          >
            TradingQ&A <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Education;
