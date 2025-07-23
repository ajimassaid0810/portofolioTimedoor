import React from 'react';
import logo from '../images/TDAlogowhite.png';
function Footer() {
  return (
<footer className="mt-auto  ">
  <div className="container">
    <div className="row">
      <div className="col-md-4 mb-3">
        <img className="mb-3" src={logo} alt="logotimedoor" style={{ objectFit: 'cover', maxHeight: '100px', maxWidth:'200px' }}/>
        <h5>Timedoor Academy Cikarang</h5>
        <p>FUN WAY TO CODE THE FUTURE
          <br/>
          Maximize children’s potential with
          A fun-based IT education
          <br/>
          <i className="bi bi-house-door-fill">​&nbsp;​Ruko Cosmo B37, Lippo Cikarang, Kab. Bekasi.</i>
          <br/>
          <i className="bi bi-telephone-fill">&nbsp;0812-6900-6651</i>
          
        </p>
      </div>
      <div className="col-md-4 mb-3">
        <h5>Quick Links</h5>
        <ul className="list-unstyled">
          <li><a href="/" className="text-decoration-none text-white">Home</a></li>
          <li><a href="/activity" className="text-decoration-none text-white">Activity</a></li>
          <li><a href="/about" className="text-decoration-none text-white">About us</a></li>
        </ul>
      </div>
      <div className="col-md-4 mb-3">
        <h5>Follow Us</h5>
        <ul className="list-inline social-icons">
          <li className="list-inline-item"><a href="#" className="text-white"><i className="bi bi-facebook"></i></a></li>
          <li className="list-inline-item"><a href="#" className="text-white"><i className="bi bi-twitter"></i></a></li>
          <li className="list-inline-item"><a href="#" className="text-white"><i className="bi bi-instagram"></i></a></li>
        </ul>
      </div>
    </div>
    <hr className="mb-4"/>
    <div className="row">
      <div className="col-md-12 text-center">
        <p>&copy; 2025 Timedoor Academy. All rights reserved.</p>
      </div>
    </div>
  </div>
</footer>
  );
}

export default Footer;
