import React from "react";

function Hero() {
  return (
    <section className="products-hero container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row text-center aboutcss mx-0">
        <h2 className="font-serif fw-bold mb-3">Zerodha Products</h2>
        <h4 className="fw-normal text-secondary mt-2">
          Sleek, modern, and intuitive trading platforms
        </h4>
      </div>
      <hr className="space mx-auto" style={{ maxWidth: "90%" }} />
    </section>
  );
}

export default Hero;
