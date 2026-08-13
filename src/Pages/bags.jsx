// import { Link } from "react-router-dom";

// function Bags() {
//   return (
//     <div>
//       <h1>Bags Page</h1>

//       <Link to="/">Back Home</Link>
//     </div>
//   );
// }

// export default Bags;




// import { Link } from "react-router-dom";
// import "./Bags.css";
// import bag1 from "../assets/bag1.png";

import { Link } from "react-router-dom";
import "./Bags.css";

import bag1 from "../assets/bag1.png";
import bag2 from "../assets/bag2.png";
import bag3 from "../assets/bag3.png";
import bag4 from "../assets/bag4.png";

const bags = [
  {
    id: 1,
    name: "Classic Leather Tote",
    price: "₦85,000",
    // image: bag1
  },
  {
    id: 2,
    name: "Mini Leather Handbag",
    price: "₦65,000",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    name: "Croc Leather Bag",
    price: "₦95,000",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 4,
    name: "Everyday Shoulder Bag",
    price: "₦70,000",
    image:
      "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    name: "Structured Top Handle",
    price: "₦90,000",
    image:
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    name: "Classic Brown Handbag",
    price: "₦75,000",
    image:
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1000&q=85",
  },
];

function Bags() {
  return (
    <div className="bags-page">

      {/* TOP NAVIGATION */}

      <nav className="bags-nav">

        <Link to="/" className="bags-logo">
          A6 COLLECTION
        </Link>

        <div className="bags-nav-links">
          <Link to="/">HOME</Link>
          <Link to="/shop">SHOP</Link>
          <Link to="/our-story">OUR STORY</Link>
        </div>

        <div className="bags-nav-icons">
          <span>⌕</span>
          <span>♡</span>
          <span>🛍</span>
        </div>

      </nav>


      {/* HERO SECTION */}

      <section className="bags-hero">

        <Link to="/" className="back-home">
          <span>←</span>
          Back to home
        </Link>

        <div className="bags-title">

          <p className="collection-label">
            THE A6 COLLECTION
          </p>

          <h1>Bags</h1>

          <p className="collection-description">
            Thoughtfully designed leather pieces made
            to become part of your everyday.
          </p>

        </div>

      </section>


      {/* PRODUCTS SECTION */}

      <main className="bags-shop">

        <div className="shop-toolbar">

          <p>
            {bags.length} pieces
          </p>

          <select defaultValue="featured">
            <option value="featured">
              Featured
            </option>

            <option value="low">
              Price: Low to High
            </option>

            <option value="high">
              Price: High to Low
            </option>
          </select>

        </div>


        <div className="bags-grid">

          {bags.map((bag) => (

            <article
              className="bag-card"
              key={bag.id}
            >

              <div className="bag-image">

                <img
                  src={bag.image}
                  alt={bag.name}
                />

                <button
                  className="wishlist"
                  aria-label="Add to wishlist"
                >
                  ♡
                </button>

              </div>


              <div className="bag-details">

                <div>
                  <h2>{bag.name}</h2>
                  <p>{bag.price}</p>
                </div>

                <Link
                  to={`/bags/${bag.id}`}
                  className="view-product"
                >
                  View product
                  <span>→</span>
                </Link>

              </div>

            </article>

          ))}

        </div>

      </main>

    </div>
  );
}

export default Bags;