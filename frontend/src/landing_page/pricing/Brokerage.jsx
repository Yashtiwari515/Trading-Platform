import React from "react";

function Brokerage() {
  return (
    <section className="brokerage-section container-fluid px-3 px-md-5 space overflow-hidden">
      <div className="row border-top pt-5 justify-content-center mx-0">
        {/* Left Column */}
        <div className="col-12 col-md-8 mt-4">
          <a href="#" className="text-decoration-none">
            <h2 className="fs-5 fw-semibold mb-4 mx-md-3">
              Brokerage Calculator
            </h2>
          </a>

          <ul className="para mt-4" style={{ lineHeight: "2" }}>
            <li>
              Call & Trade and RMS auto-squareoff: Additional charges of ₹50 +
              GST per order.
            </li>
            <li>Digital contract notes will be sent via e-mail.</li>
            <li>
              Physical copies of contract notes, if required, shall be charged
              ₹20 per contract note. Courier charges apply.
            </li>
            <li>
              For NRI account (non-PIS), 0.5% or ₹100 per executed order for
              equity (whichever is lower).
            </li>
            <li>
              For NRI account (PIS), 0.5% or ₹200 per executed order for equity
              (whichever is lower).
            </li>
            <li>
              If the account is in debit balance, any order placed will be
              charged ₹40 per executed order instead of ₹20 per executed order.
            </li>
          </ul>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-4 mt-4 text-center text-md-start">
          <a href="#" className="text-decoration-none">
            <h2 className="fs-5 fw-semibold mb-3 mx-md-3">List of Charges</h2>
          </a>

          <p className="para" style={{ lineHeight: "1.8" }}>
            Find all the details of Zerodha’s brokerage structure, government
            taxes, and other applicable transaction charges on the official
            pricing page.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Brokerage;
