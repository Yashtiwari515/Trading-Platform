import React from "react";

function Team() {
  return (
    <section className="team-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <hr className="mb-4" />
      <div className="row justify-content-center text-center mx-0">
        <h2 className="mb-5 fw-semibold">People</h2>

        {/* Image Section */}
        <div className="col-12 d-flex justify-content-center mb-4">
          <div className="team-image-wrapper text-center">
            <img
              src="media/images/nithinKamath.jpg"
              alt="Founder"
              className="img-fluid rounded-circle"
            />
            <h4 className="mt-4 mb-1">Nithin Kamath</h4>
            <h6 className="text-secondary">Founder, CEO</h6>
          </div>
        </div>

        {/* Text Section */}
        <div className="col-12 col-md-8 text-md-start text-center">
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade-long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            Playing basketball is his zen.
          </p>
          <p className="fs-6 fs-md-5" style={{ lineHeight: "1.8" }}>
            Connect on{" "}
            <a
              href="https://nithinkamath.me/"
              className="text-decoration-none text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Homepage
            </a>{" "}
            /{" "}
            <a
              href="https://tradingqna.com/u/nithin/summary"
              className="text-decoration-none text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              TradingQnA
            </a>{" "}
            /{" "}
            <a
              href="https://x.com/Nithin0dha"
              className="text-decoration-none text-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              Twitter
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Team;
