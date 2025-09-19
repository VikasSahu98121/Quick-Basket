import React from "react";
import { Link } from "react-router-dom";

export const Error = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 text-center bg-light">
      <h1 className="display-1 fw-bold text-success mb-3" style={{ fontSize: "8rem" }}>
        404
      </h1>
      <h2 className="mb-3 text-dark">Oops! Page Not Found</h2>
      <p className="text-success mb-4" style={{ maxWidth: "500px" }}>
        The page you're looking for doesn't exist or has been moved. Let's get you back home.
      </p>
      <Link
        to="/"
        className="btn btn-success btn-lg rounded-pill px-4 py-2"
        style={{ transition: "0.3s" }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
        }}
      >
        Go Back Home
      </Link>
    </div>
  );
};
