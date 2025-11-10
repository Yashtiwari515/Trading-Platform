import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <section className="notfound-wrapper d-flex justify-content-center align-items-center flex-column text-center">
      <h1 className="fw-bold font-serif display-4 mb-3 text-primary">404</h1>
      <h3 className="fw-semibold mb-3">Page Not Found</h3>
      <p className="para mb-4">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary px-4 py-2 signupbtn fs-6">
        Go Back Home
      </Link>
    </section>
  );
}

export default NotFound;
