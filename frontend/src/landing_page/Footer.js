import React from "react";

function Footer() {
  return (
    <footer  style={{backgroundColor:"rgb(240, 240, 240)"}}>
    <div className="container border-top mt-5">
      <div className="row mt-5">
        <div className="col">
          <img src="/media/logo.svg" alt="logo" style={{ width: "50%" }} />
          <p>
            {" "}
            &copy; 2010 - 2024, Not Zerodha Broking Ltd. All rights reserved.
          </p>
        </div>
        <div className="col" >
          <p>Company</p>
          <a className="text-muted " style={{textDecoration:"none"}} href="#">About</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}   href="#"> Products</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}} href="#">Pricing</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Referral Programme</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Careers</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Zerodha.tech</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Press & media</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">erodha cares (CSR)</a>
          <br />
        </div>
        <div className="col">
          <p>Support</p>
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Contact</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Support portal</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Z-connect blog</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">List of charges</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Downloads and resources</a>
          <br />
        </div>
        <div className="col">
          <p>Account</p>
          <a className="text-muted " style={{textDecoration:"none"}} href="#">Open and account</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">Fund transfer</a>
          <br />
          <a className="text-muted " style={{textDecoration:"none"}}href="#">60 day challenge</a>
          <br />
        </div>
      </div>

      <div className="mt-5  text-muted " style={{ fontSize: "14px" }}>
        <p>
          Zerodha Broking Ltd.: Member of NSE & BSE – SEBI Registration no.:
          INZ000031633 CDSL: Depository services through Zerodha Securities Pvt.
          Ltd. – SEBI Registration no.: IN-DP-100-2015. Commodity Trading
          through Zerodha Commodities Pvt. Ltd. MCX: 46025 – SEBI Registration
          no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154,
          4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th
          Phase, Bengaluru - 560078, Karnataka, India. For any complaints
          pertaining to securities broking please write to
          complaints@zerodha.com, for DP related to [truncated]. Please ensure
          you carefully read the Risk Disclosure Document as prescribed by SEBI
          | ICF.
        </p>
      </div>
    </div>
    </footer>
  );
}
export default Footer;
