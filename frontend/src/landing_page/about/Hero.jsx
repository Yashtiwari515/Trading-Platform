import React from "react";
function Hero() {
  return (
    <div className="hero-section container-fluid mt-5 px-3 px-md-5">
      <div className="row justify-content-center text-center mx-0">
        <div className="col-12 col-md-10 px-0">
          <h1 className="fs-4 fs-md-3 fw-semibold aboutcss text-wrap">
            We pioneered the discount broking model in India.
            <br className="d-none d-md-block" />
            Now, we are breaking ground with our technology.
          </h1>
        </div>
      </div>

      <hr className="mt-5 mb-5" />

      <div className="row mt-4 mb-5 justify-content-center mx-0">
        {/* Left Column */}
        <div className="col-12 col-md-6 mb-4 mb-md-0 px-3">
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            We kick-started operations on the 15th of August, 2010 with the goal
            of breaking all barriers that traders and investors face in India in
            terms of cost, support, and technology. We named the company
            Zerodha, a combination of Zero and "Rodha", the Sanskrit word for
            barrier.
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            Today, our disruptive pricing models and in-house technology have
            made us the biggest stock broker in India.
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            Over 1.6+ crore clients place billions of orders every year through
            our powerful ecosystem of investment platforms, contributing over
            15% of all Indian retail trading volumes.
          </p>
        </div>

        {/* Right Column */}
        <div className="col-12 col-md-6 px-3">
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            In addition, we run a number of popular open online educational and
            community initiatives to empower retail traders and investors.
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            <a href="https://rainmatter.com/" className="text-decoration-none">
              Rainmatter
            </a>
            , our fintech fund and incubator, has invested in several fintech
            startups with the goal of growing the Indian capital markets.
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            And yet, we are always up to something new every day. Catch up on
            the latest updates on our{" "}
            <a
              href="https://zerodha.com/z-connect/"
              className="text-decoration-none"
            >
              blog
            </a>{" "}
            or see what the media is saying about us or learn more about our
            business and product philosophies.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
