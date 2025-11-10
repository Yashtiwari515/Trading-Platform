import React from "react";

function LeftSec({
  imageUrl,
  name,
  description,
  trylink,
  googlelink,
  applelink,
}) {
  return (
    <section className="leftsec-section container-fluid px-3 px-md-5 mt-5 overflow-hidden">
      <div className="row align-items-center justify-content-center mx-0">
        {/* Left Image */}
        <div className="col-12 col-md-5 text-center mb-4 mb-md-0">
          <img
            src={imageUrl}
            alt={name}
            className="img-fluid"
            style={{ maxWidth: "400px", width: "90%", height: "auto" }}
          />
        </div>

        {/* Right Text */}
        <div className="col-12 col-md-5 text-center text-md-start p-3 p-md-5">
          <h2 className="font-serif fw-bold mb-3">{name}</h2>
          <p className="para mb-4">{description}</p>

          <div className="mt-3">
            <a
              href={trylink}
              className="text-decoration-none text-primary fw-semibold"
            >
              Try demo <i className="fa-solid fa-arrow-right-long"></i>
            </a>
          </div>

          <div className="mt-4 d-flex justify-content-center justify-content-md-start align-items-center flex-wrap gap-3">
            <a href={googlelink}>
              <img
                src="media/images/googlePlayBadge.svg"
                alt="Google Play Store"
                className="store-badge"
              />
            </a>
            <a href={applelink}>
              <img
                src="media/images/appstoreBadge.svg"
                alt="Apple App Store"
                className="store-badge"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LeftSec;
