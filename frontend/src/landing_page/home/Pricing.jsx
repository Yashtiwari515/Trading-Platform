import React from "react";

function Pricing() {
  return (
    <section className="pricing-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row align-items-center justify-content-center mx-0 mb-5">
        {/* Left Column */}
        <div className="col-12 col-md-5 text-center text-md-start mb-4 mb-md-0">
          <h2 className="fw-semibold mb-4">Unbeatable pricing</h2>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <a
            href="#"
            className="text-decoration-none fw-semibold text-primary"
            style={{ fontSize: "1.1rem" }}
          >
            See pricing <i className="fa-solid fa-arrow-right-long"></i>
          </a>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-7 px-md-5">
          <div className="row g-4 justify-content-center">
            {/* Card 1 */}
            <div className="col-12 col-sm-6 col-md-4 text-center text-md-start">
              <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                <img
                  src="media/images/pricing0.svg"
                  alt="Free account opening"
                  className="pricing-img me-3"
                  style={{ width: "50px", height: "auto" }}
                />
                <p className="pricing-para mb-0">Free account opening</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-12 col-sm-6 col-md-4 text-center text-md-start">
              <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                <img
                  src="media/images/pricing0.svg"
                  alt="Free equity delivery"
                  className="pricing-img me-3"
                  style={{ width: "50px", height: "auto" }}
                />
                <p className="pricing-para mb-0">
                  Free equity delivery and direct mutual funds
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-12 col-sm-6 col-md-4 text-center text-md-start">
              <div className="d-flex align-items-center justify-content-center justify-content-md-start">
                <img
                  src="media/images/intradayTrades.svg"
                  alt="Intraday & F&O"
                  className="pricing-img me-3"
                  style={{ width: "50px", height: "auto" }}
                />
                <p className="pricing-para mb-0">Intraday and F&O</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Pricing;
