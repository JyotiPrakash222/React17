import React from "react";
import heroImg from "../assets/images/buy1.webp";
import Model from "../assets/images/model1.webp";
import BestSellers from "../components/BestSellers";
function Home() {
  return (
    <>
      <section className="hero">
        <img className="hero-img" src={heroImg} alt="" />
        <button className="hero-btn">SHOP NOW</button>
      </section>
      <section className="service-ticker">
        <div className="ticker">
          <div className="ticker-track">
            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            {/* Duplicate for seamless infinite loop */}

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>

            <p className="ticker-item">
              BUY 1, GET 1 FREE ON ALL GLASSES! CODE: <span>SUMMER</span>
            </p>
          </div>
        </div>
      </section>
      <section className="main-banner">
        <img src={Model} alt="Model" className="model" />
        <div className="overlay-text">
          <h2>SUNGLASSES</h2>
          <button className="shop-now-btn">SHOP NOW</button>
        </div>
      </section>
      <section className="content-section">
        <BestSellers/>
      </section>
    </>
  );
}

export default Home;
