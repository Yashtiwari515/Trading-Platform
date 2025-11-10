import React from "react";
import { Link } from "react-router-dom";

function OpenAccount() {
  return (
    <section className="openaccount-section container-fluid px-3 px-md-5 mt-5 mb-5 overflow-hidden">
      <div className="row text-center justify-content-center mx-0">
        <div className="col-12 col-md-10">
          <h2 className="font-serif fw-bold mb-3">Open a Zerodha account</h2>
          <p className="fs-5 para mb-4">
            Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
            F&O trades.
          </p>

          <Link to="/signup">
            <button className="btn btn-primary fs-5 px-4 py-2 signupbtn mt-3">
              Sign Up for free
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default OpenAccount;
