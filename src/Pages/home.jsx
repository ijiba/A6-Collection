import { useState } from "react";
import { Link } from "react-router-dom";
import heroImage from "../assets/backg.png";

function App() {
  return (
    <div className="site">
      <nav className="navbar">
        <h1>A6 COLLECTION</h1>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#shop">Shop</a>
          <a href="#story">Our Story</a>
        </div>

        <div className="nav-icons">
            <a href="#search">⌕</a>
            <a href="#favorites">♡</a>
            <a href="#cart">🛍</a>
          {/* <span>⌕</span>
          <span>♡</span>
          <span>🛍</span> */}
        </div>
      </nav>

      <section className="hero" id="home">
        <img src={heroImage} alt="A6 Collection leather products" />

        <div className="hero-overlay">
          <p>Handcrafted Leather Goods</p>
          <h2>Made with intention. Designed to last.</h2>
          <a href="#shop">Explore Collection</a>
        </div>
      </section>

      <section className="intro" id="story">
        <p className="small-title">A6 Collection</p>
        <h2>Timeless leather pieces, carefully made by hand.</h2>
        <p>
          From handmade leather bags and shoes to belts and accessories, every
          piece is crafted with quality, detail, and everyday elegance in mind.
        </p>
      </section>

      <section className="categories" id="shop">
        <Link to="/bags" className="category">
          <h3>Bags</h3>
          <p>Elegant leather bags for work, travel, and everyday use.</p>
        </Link>

        <Link to="/shoes" className="category">
          <h3>Shoes</h3>
          <p>Handcrafted leather shoes made for comfort and style.</p>
        </Link>

        <Link to="/belts" className="category">
          <h3>Belts</h3>
          <p>Classic leather belts designed to complete every outfit.</p>
        </Link>

        <Link to="/accessories" className="category">
          <h3>Accessories</h3>
          <p>Wallets, card holders, key holders, and more.</p>
        </Link>
      </section>

      <section className="craft">
        <div>
          <p className="small-title">Craftsmanship</p>
          <h2>Every stitch tells a story.</h2>
          <p>
            Each A6 piece is made using carefully selected leather and skilled
            craftsmanship, creating products that age beautifully over time.
          </p>
        </div>
      </section>

      <section className="cta">
        <h2>Luxury in every detail.</h2>
        <p>
          Discover handmade leather goods for local and international style.
        </p>
        <a href="#shop">Shop Now</a>
      </section>

      <footer>
        <p>© 2026 A6 Collection. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
