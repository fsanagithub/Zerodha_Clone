import React from 'react';

function Team() {
  return (
    <div className="container">
      {/* Heading */}
      <div className="row p-5 mt-5 mb-5 border-top">
        <h1 className="text-center">People</h1>
      </div>

      {/* Content Row */}
      <div
        className="row p-5 mt-5 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        {/* LEFT SIDE - Image & Name */}
        <div className="col-md-6 p-5 d-flex justify-content-center">
          <div className="hero-image-container text-center">
            <img
              src="/media/picture.png"
              alt="Sana Fatima - Full Stack Developer"
              className="hero-image"
            />
            <h4 className="mt-3">Sana Fatima</h4>
            <p>Full Stack Developer</p>
          </div>
        </div>

        {/* RIGHT SIDE - About Me + Social Links */}
        <div className="col-md-6 p-5">
          <p>
            I am a Full Stack Developer with hands-on experience in building modern web
            applications using HTML, CSS, JavaScript, React, Node.js, Express.js, and
            RESTful APIs.
          </p>
          <p>
             I have developed a strong
            foundation in backend development and database management using MongoDB.
          </p>
          <p>
            As I approach graduation, I am excited to step into the tech industry,
            continuously learn, and contribute to meaningful and impactful projects.
          </p>

          {/* Social Links */}
          <div className="mt-4">
          
            <p>Email: fsana061@gmail.com</p>
           
          </div>
        </div>
      </div>
    </div>
  );
}

export default Team;
