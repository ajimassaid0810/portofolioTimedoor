import React from 'react';
import { Link } from 'react-router-dom';
import teacher1 from '../images/people/teacher1ori.jpg';
import teacher2 from '../images/people/teacher2.jpg';


function AboutUs() {
  return (
    <main className="container my-5">
      <div className="text-center mb-4">
        <h1 className="text-success fw-bold">Our Activity</h1>
      </div>

      <div id="activityCarousel" className="carousel slide" data-bs-ride="carousel">
        {/* Indicators */}
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#activityCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#activityCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#activityCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner rounded shadow">
          <div className="carousel-item active">
            <Link to="/">
              <img src={teacher1} className="carousel-image d-block w-100 img-fluid" alt="Exhibition 2024" style={{ objectFit: 'cover', maxHeight: '600px' }} />
            </Link>
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h5>Teacher & Staff</h5>
              <p>With Founder and CEO TIMEDOOR Yutaka Tokunaga</p>
            </div>
          </div>

          <div className="carousel-item">
            <Link to="/">
              <img src={teacher2} className="carousel-image d-block w-100 h-75 img-fluid" alt="Coding Camp 2024" style={{ objectFit: 'cover', maxHeight: '600px' }} />
            </Link>
            <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 p-3 rounded">
              <h5>Teacher & Staff</h5>
              <p>Empowering young minds through technology and teamwork.</p>
            </div>
          </div>
        </div>

        {/* Controls */}
        <button className="carousel-control-prev" type="button" data-bs-target="#activityCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#activityCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </main>
  );
}

export default AboutUs;
