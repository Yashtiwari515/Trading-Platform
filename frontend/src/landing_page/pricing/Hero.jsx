import React from "react";

function Hero() {
  return (
    <section className="charges-hero container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      {/* Header */}
      <div className="row text-center aboutcss mx-0">
        <h1 className="font-serif fw-bold mb-3">Charges</h1>
        <p className="fs-5 fs-md-4 para mb-5">List of all charges and taxes</p>
      </div>

      {/* Cards */}
      <div className="row justify-content-center text-center mx-0 g-5 py-4">
        {/* Card 1 */}
        <div className="col-12 col-md-4 d-flex flex-column align-items-center">
          <img
            src="media/images/pricing0.svg"
            alt="Free equity delivery"
            className="img-fluid mb-3"
            style={{ maxWidth: "200px" }}
          />
          <h3 className="font-serif fw-bold mb-2">Free equity delivery</h3>
          <p className="para fs-6 fs-md-5 px-3">
            All equity delivery investments (NSE, BSE) are absolutely free — ₹0
            brokerage.
          </p>
        </div>

        {/* Card 2 */}
        <div className="col-12 col-md-4 d-flex flex-column align-items-center">
          <img
            src="media/images/intradayTrades.svg"
            alt="Intraday and F&O trades"
            className="img-fluid mb-3"
            style={{ maxWidth: "200px" }}
          />
          <h3 className="font-serif fw-bold mb-2">Intraday and F&O trades</h3>
          <p className="para fs-6 fs-md-5 px-3">
            Flat ₹20 or 0.03% (whichever is lower) per executed order on
            intraday trades across equity, currency, and commodity trades. Flat
            ₹20 on all option trades.
          </p>
        </div>

        {/* Card 3 */}
        <div className="col-12 col-md-4 d-flex flex-column align-items-center">
          <img
            src="media/images/pricingMF.svg"
            alt="Free direct MF"
            className="img-fluid mb-3"
            style={{ maxWidth: "200px" }}
          />
          <h3 className="font-serif fw-bold mb-2">Free direct MF</h3>
          <p className="para fs-6 fs-md-5 px-3">
            All direct mutual fund investments are absolutely free — ₹0
            commissions & DP charges.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
