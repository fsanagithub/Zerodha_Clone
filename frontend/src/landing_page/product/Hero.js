import React from "react";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="row text-center mt-5 fs-4">
        <h2>Technology</h2>
        <h4 className="text-muted mt-3">Sleek, modern and inituitive trading platforms.</h4>
        <p className="mt-3 mb-5">
          check out our{" "}
          <a href="#" style={{textDecoration:"none"}}>
            investmet offerings
            <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
        </p>
      </div>


    </div>
  );
}

export default Hero;
