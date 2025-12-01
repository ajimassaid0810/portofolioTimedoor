import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import akanaBg from '../images/Delivery Service.gif';
import akana from '../images/akananbg.png'

function LoginPage() {
  return (
    <div className="min-vh-100 d-flex justify-content-center align-items-center bg-light " style={{
    backgroundImage: `url(${akana})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}>
        
      <div
        className="p-4 rounded-4 shadow"
        style={{
          width: "350px",
          backgroundColor: "#E8D6C1",
          border: "6px solid #B4997A",
        }}
      >
        <h5 className="text-center fw-semibold text-uppercase text-secondary mb-3" style={{ fontSize: "14px" }}>
          PT. AKANA MAKMUR SENTOSA
        </h5>

        <div className="text-center mb-3">
          <img
            src={akanaBg}
            alt="Worker"
            className="img-fluid"
            style={{ width: "200px", height: "200px" }}
          />
        </div>

        <form>
          <div className="mb-3">
            <input
              type="text"
              className="form-control rounded-pill"
              placeholder="Username"
            />
          </div>
          <div className="mb-3">
            <input
              type="password"
              className="form-control rounded-pill"
              placeholder="Password"
            />
          </div>
          <button type="submit" className="btn btn-dark w-100 rounded-pill">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
