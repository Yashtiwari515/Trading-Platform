import React from "react";
import { Link } from "react-router-dom";
import "./Style.css";

function Hero() {
  return (
    <section className="home-hero container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row justify-content-center text-center mx-0">
        {/* Hero Image */}
        <div className="col-12 mb-4">
          <img
            src="media/images/homeHero.png"
            alt="Hero"
            className="hero-img"
          />
        </div>

        {/* Hero Text */}
        <div className="col-12 col-md-10">
          <h1 className="mt-4 mb-3 fw-bold font-serif">Invest in everything</h1>
          <p className="fs-5 text-secondary mb-4 px-2 px-md-0">
            Online platform to invest in stocks, derivatives, mutual funds,
            ETFs, bonds, and more.
          </p>

          <Link to="/signup">
            <button className="btn btn-primary fs-5 px-4 py-2 mt-3 signupbtn">
              Sign Up for free
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Hero;
