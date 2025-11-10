import React from "react";

function Awards() {
  return (
    <section className="awards-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row align-items-center justify-content-center mx-0">
        {/* Left Image */}
        <div className="col-12 col-md-6 text-center mb-4 mb-md-0">
          <img
            src="media/images/largestBroker.svg"
            alt="Largest Broker"
            className="img-fluid"
            style={{ maxWidth: "350px", width: "80%" }}
          />
        </div>

        {/* Right Text */}
        <div className="col-12 col-md-6 mb-5 text-center text-md-start">
          <h2 className="fw-bold mb-3">Largest stock broker in India</h2>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            2+ million clients contribute to over 15% of all retail order
            volumes in India daily by trading and investing in:
          </p>

          <div className="row mt-4 mb-3 text-start text-md-start">
            <div className="col-6">
              <ul className="list-unstyled">
                <li>Futures and Options</li>
                <li>Commodity derivatives</li>
                <li>Currency derivatives</li>
              </ul>
            </div>
            <div className="col-6">
              <ul className="list-unstyled">
                <li>Stocks & IPOs</li>
                <li>Direct mutual funds</li>
                <li>Bonds and Govt. Securities</li>
              </ul>
            </div>
          </div>

          <div className="text-center text-md-start">
            <img
              src="media/images/pressLogos.png"
              alt="Press Logos"
              className="img-fluid"
              style={{ maxWidth: "500px", width: "90%" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Awards;
