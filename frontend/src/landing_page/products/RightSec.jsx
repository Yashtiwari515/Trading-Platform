import React from "react";

function RightSec({ name, description, imageUrl }) {
  return (
    <section className="rightsec-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row align-items-center justify-content-center mx-0">
        {/* Left Text */}
        <div className="col-12 col-md-5 text-center text-md-start p-3 p-md-5">
          <h2 className="font-serif fw-bold mb-3">{name}</h2>
          <p className="para mb-4">{description}</p>
        </div>

        {/* Right Image */}
        <div className="col-12 col-md-5 text-center">
          <img
            src={imageUrl}
            alt={name}
            className="img-fluid"
            style={{ maxWidth: "400px", width: "90%", height: "auto" }}
          />
        </div>
      </div>
    </section>
  );
}

export default RightSec;
