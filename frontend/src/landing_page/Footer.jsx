import React from "react";

function Footer() {
  return (
    <footer className="footer-section container-fluid px-3 px-md-5 mt-5">
      <hr />
      <div className="row justify-content-center text-start text-md-left mx-0">
        {/* Logo and Socials */}
        <div className="col-12 col-md-3 mt-3 text-center text-md-start">
          <img
            src="media/images/logo.svg"
            alt="Logo"
            style={{ width: "120px", maxWidth: "60%" }}
          />
          <p className="footerpara mt-3 mb-2" style={{ fontSize: "0.9rem" }}>
            © 2010 - 2025, Zerodha Broking Ltd. All rights reserved.
          </p>

          <div className="icons d-flex justify-content-center justify-content-md-start gap-3 fs-5 mt-3 mb-3">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-x-twitter"></i>
            <i className="fa-brands fa-linkedin-in"></i>
            <i className="fa-brands fa-instagram"></i>
          </div>

          <hr className="d-md-none" />
        </div>

        {/* Account */}
        <div className="col-6 col-md-3 mt-3">
          <h5 className="fw-semibold mb-3">Account</h5>
          <ul className="list-unstyled footerlist">
            <li>
              <a href="#">Open demat account</a>
            </li>
            <li>
              <a href="#">Minor demat account</a>
            </li>
            <li>
              <a href="#">NRI demat account</a>
            </li>
            <li>
              <a href="#">Commodity</a>
            </li>
            <li>
              <a href="#">Dematerialisation</a>
            </li>
            <li>
              <a href="#">Fund transfer</a>
            </li>
            <li>
              <a href="#">MTF</a>
            </li>
            <li>
              <a href="#">Referral program</a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div className="col-6 col-md-3 mt-3">
          <h5 className="fw-semibold mb-3">Support</h5>
          <ul className="list-unstyled footerlist">
            <li>
              <a href="#">Contact us</a>
            </li>
            <li>
              <a href="#">Support portal</a>
            </li>
            <li>
              <a href="#">How to file a complaint?</a>
            </li>
            <li>
              <a href="#">Status of your complaints</a>
            </li>
            <li>
              <a href="#">Bulletin</a>
            </li>
            <li>
              <a href="#">Circular</a>
            </li>
            <li>
              <a href="#">Z-Connect blog</a>
            </li>
            <li>
              <a href="#">Downloads</a>
            </li>
          </ul>
        </div>

        {/* Company */}
        <div className="col-12 col-md-3 mt-3">
          <h5 className="fw-semibold mb-3 ">Company</h5>
          <ul className="list-unstyled footerlist">
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Philosophy</a>
            </li>
            <li>
              <a href="#">Press & media</a>
            </li>
            <li>
              <a href="#">Careers</a>
            </li>
            <li>
              <a href="#">Zerodha Cares (CSR)</a>
            </li>
            <li>
              <a href="#">Zerodha.tech</a>
            </li>
            <li>
              <a href="#">Open source</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-4">
        <p
          className="text-secondary"
          style={{ fontSize: "0.9rem", lineHeight: "1.6" }}
        >
          Procedure to file a complaint on SEBI SCORES: Register on SCORES
          portal. Mandatory details for filing complaints on SCORES: Name, PAN,
          Address, Mobile Number, E-mail ID. Benefits: Effective Communication,
          Speedy redressal of the grievances.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
