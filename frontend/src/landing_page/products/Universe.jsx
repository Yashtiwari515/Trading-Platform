import React from "react";
import { Link } from "react-router-dom";

function Universe() {
  return (
    <section className="universe-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      {/* Technology Stack Header */}
      <div className="row text-center mx-0 mb-5">
        <h3 className="font-serif aboutcss fw-normal">
          Want to know more about our technology stack? Check out the{" "}
          <a
            href="https://zerodha.tech/"
            className="text-decoration-none text-primary fw-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            Zerodha.tech
          </a>{" "}
          blog.
        </h3>
      </div>

      {/* Universe Heading */}
      <div className="row text-center mx-0">
        <h2 className="font-serif fw-bold mb-3">The Zerodha Universe</h2>
        <p className="fs-6 fs-md-5 text-secondary">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      {/* Top Row of Logos */}
      <div className="row justify-content-center align-items-center text-center mt-5 g-4">
        <div className="col-6 col-md-4">
          <a href="https://www.zerodhafundhouse.com/" target="_blank">
            <img
              src="media/images/zerodhaFundhouse.png"
              alt="Zerodha Fundhouse"
              className="img-fluid universe-logo"
              style={{ maxWidth: "200px" }}
            />
          </a>
        </div>
        <div className="col-6 col-md-4">
          <a href="https://sensibull.com/" target="_blank">
            <img
              src="media/images/sensibullLogo.svg"
              alt="Sensibull"
              className="img-fluid universe-logo"
              style={{ maxWidth: "220px" }}
            />
          </a>
        </div>
        <div className="col-6 col-md-4">
          <a
            href="https://www.tijorifinance.com/ideas-dashboard/"
            target="_blank"
          >
            <img
              src="media/images/tijori.svg"
              alt="Tijori Finance"
              className="img-fluid universe-logo"
              style={{ maxWidth: "200px" }}
            />
          </a>
        </div>
      </div>

      {/* Bottom Row of Logos */}
      <div className="row justify-content-center align-items-center text-center aboutcss g-4">
        <div className="col-6 col-md-4">
          <a href="https://www.streak.tech/home" target="_blank">
            <img
              src="media/images/streakLogo.png"
              alt="Streak"
              className="img-fluid universe-logo"
              style={{ maxWidth: "200px" }}
            />
          </a>
        </div>
        <div className="col-6 col-md-4">
          <a href="https://smallcase.zerodha.com/" target="_blank">
            <img
              src="media/images/smallcaseLogo.png"
              alt="Smallcase"
              className="img-fluid universe-logo"
              style={{ maxWidth: "200px" }}
            />
          </a>
        </div>
        <div className="col-6 col-md-4">
          <a href="https://joinditto.in/" target="_blank">
            <img
              src="media/images/dittoLogo.png"
              alt="Ditto"
              className="img-fluid universe-logo"
              style={{ maxWidth: "180px" }}
            />
          </a>
        </div>
      </div>

      {/* Sign-up Button */}
      <div className="row text-center space mx-0">
        <Link to="/signup">
          <button className="btn btn-primary fs-6 fs-md-5 px-4 py-2 mt-4 signupbtn">
            Sign Up for free
          </button>
        </Link>
      </div>
    </section>
  );
}

export default Universe;
