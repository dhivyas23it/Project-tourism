
// import "./Home.css";

// function Home() {
//   return (
//     <div className="home-page">
//       {/* HERO SECTION */}
//       <section className="hero">
//         <div className="hero-content">
//           <h1>
//             Welcome to <span>EliteVoyage</span>
//           </h1>
//           <p>
//             Discover beautiful destinations, book hotels, and plan unforgettable
//             journeys — all in one place.
//           </p>

//           <div className="hero-buttons">
//           <a href="/explore">
//   <button className="primary-btn">Explore Destinations</button>
// </a>

//             <button className="secondary-btn">Search Trips</button>
//           </div>
//         </div>

//         <div className="hero-images">
//           <img
//             src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
//             alt="Beach"
//           />
//           <img
//             src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
//             alt="Mountains"
//           />
//           <img
//             src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
//             alt="Travel"
//           />
//         </div>
//       </section>

//       {/* FEATURES */}
//       <section className="features">
//         <h2>Why Choose EliteVoyage?</h2>

//         <div className="feature-grid">
//           <div className="feature-card">
//             <h3>🌟 Curated Experiences</h3>
//             <p>
//               Hand-picked destinations and travel packages designed for comfort
//               and adventure.
//             </p>
//           </div>

//           <div className="feature-card">
//             <h3>🏨 Easy Bookings</h3>
//             <p>
//               Book hotels and trips effortlessly with transparent pricing and
//               trusted partners.
//             </p>
//           </div>

//           <div className="feature-card">
//             <h3>📞 24/7 Support</h3>
//             <p>
//               Our travel experts are always available to help you at every step.
//             </p>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }

// export default Home;



import { useNavigate } from "react-router-dom";

import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate()
  
  return (
    <div className="home-page">

      {/* 🔐 LOGIN / REGISTER (TOP RIGHT) */}
      <div className="home-auth">
        <Link to="/login">
          <button className="home-login-btn">Login</button>
        </Link>
        <Link to="/register">
          <button className="home-register-btn">Register</button>
        </Link>
      </div>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Welcome to <span>EliteVoyage</span>
          </h1>
          <p>
            Discover beautiful destinations, book hotels, and plan unforgettable
            journeys — all in one place.
          </p>

          <div className="hero-buttons">
            <Link to="/explore">
              <button className="primary-btn">Explore Destinations</button>
            </Link>

            

            
            <button
  className="secondary-btn"
  onClick={() => navigate("/itinerary-builder")}
>
  Build Itinerary
</button>


            <button
    className="secondary-btn"
    onClick={() => navigate("/trip-ai")}
  >
    AI Trip Planner
  </button>
          </div>
        </div>

        <div className="hero-images">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
            alt="Beach"
          />
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
            alt="Mountains"
          />
          <img
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1"
            alt="Travel"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Why Choose EliteVoyage?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>🌟 Curated Experiences</h3>
            <p>
              Hand-picked destinations and travel packages designed for comfort
              and adventure.
            </p>
          </div>

          <div className="feature-card">
            <h3>🏨 Easy Bookings</h3>
            <p>
              Book hotels and trips effortlessly with transparent pricing and
              trusted partners.
            </p>
          </div>

          <div className="feature-card">
            <h3>📞 24/7 Support</h3>
            <p>
              Our travel experts are always available to help you at every step.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

