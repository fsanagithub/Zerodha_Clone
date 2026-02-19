import React from "react";

function Hero() {
  return (
    <div className="container">
      <div className="row p-4 mt-5 border-bottom text-center">
        <h1>Pricing</h1>
        <h3 className="text-muted mt-3 fs-5">
          Free quity investments and flat 20 traday and F&O trades.
        </h3>
      </div>
      <div className="row p-5 mt-5 text-center">
        <div className="col-4 p-4">
            <img src="/media/pricingEquity.svg"/>
            <h3 className="fs-3">Free quity delivery</h3>
            <p className="text-muted">All quity delivery investments(NSE,BSE), are absolutely Free
                0 brokerage.
            </p>
        </div>
        <div className="col-4 p-4">
            <img src="/media/intradayTrades.svg"/>
            <h3 className="fs-3">Intraday and F&O trades</h3>
            <p className="text-muted">Flat Rs. 20 or 0.03%(whichever is lower) per 
                executed order on traday trades across equity, currency, and commodity trades.
            </p>
        </div>
        <div className="col-4 p-4">
            <img src="/media/pricingEquity.svg"/>
            <h3 className="fs-3">Free direct MF</h3>
            <p className="text-muted">All direct mutual fund investments are Free
                - 0 commissions and DP charges.
            </p>
        </div>
      </div>
    </div>
  );
}

export default Hero;
