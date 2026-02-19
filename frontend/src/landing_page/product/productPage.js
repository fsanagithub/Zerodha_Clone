import React from "react";
import Hero from "../product/Hero";
import LeftSection from "../product/LeftSection";
import RightSection from "../product/RightSection";
import Universe from "../product/Universe";
import Navbar from "../Navbar";
import Footer from "../Footer";
import OpenAccount from "../OpenAccount";
function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURl="/media/kite.png"
        productName="Kite"
        productDescription="our ultra-fast flagship trading platform with streaming market data,
        advanced charts, and elegant UI, and more. Enjoy the Kite experience seamlessly on your
         Andriod and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
    
     <RightSection
        productName="Console"
        productDescription="The central Dashboard for your Zerodha account. Gain insights into your 
        trades and investments with in-depth reports and visualization."
        learnMore="" 
        imageURL="/media/console.png"/>  


      <LeftSection
        imageURl="/media/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, dleivered directly to 
        your Demat account. Enjoy the investment experience on your Android and iOS devices."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />
 
      <RightSection
        productName="Kite Connect API"
        productDescription="Build powerful trading plaforms and experiences with our
        super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase 
        it to our clientbase."
        learnMore="" 
        imageURL="/media/kiteconnect.png"/>  


        <LeftSection
        imageURl="/media/varsity.png"
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage
        and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        tryDemo=""
        learnMore=""
        googlePlay=""
        appStore=""
      />

      <Universe />
    </>
  );
}

export default ProductPage;
