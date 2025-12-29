// import { useParams } from "react-router-dom";
// import { useState } from "react";
// import BookingModal from "../components/BookingModal";
// import "./PackageDetails.css";

// const BASE = import.meta.env.BASE_URL;

// const packageData = {
//   /* ================= GOA ================= */
//   goa: {
//     title: "Goa Beach Escape",
//     country: "India",
//     duration: "5 Days / 4 Nights",
//     price: "₹18,000",
//     hero: `${BASE}images/goa.jpg`,

//     places: [
//       {
//         name: "Baga Beach",
//         img: `${BASE}images/baga.jpg`,
//         desc:
//           "Baga Beach is Goa’s most vibrant beach, famous for nightlife, beach parties, water sports, and international visitors."
//       },
//       {
//         name: "Calangute Beach",
//         img: `${BASE}images/calangute.jpg`,
//         desc:
//           "Known as the Queen of Beaches, Calangute offers shopping streets, calm waves, and family-friendly atmosphere."
//       },
//       {
//         name: "Dudhsagar Falls",
//         img: `${BASE}images/dudhsagar.jpg`,
//         desc:
//           "One of India’s tallest waterfalls, surrounded by dense forests and scenic railway bridges."
//       }
//     ],

//     reviews: [
//       {
//         name: "Rohit Sharma",
//         rating: 5,
//         comment: "Goa nightlife and beaches were unforgettable!"
//       },
//       {
//         name: "Ananya Patel",
//         rating: 4.6,
//         comment: "Perfect mix of relaxation and fun."
//       }
//     ]
//   },

//   /* ================= KERALA ================= */
//   kerala: {
//     title: "Kerala Backwaters Retreat",
//     country: "India",
//     duration: "6 Days / 5 Nights",
//     price: "₹22,000",
//     hero: `${BASE}images/kerala.jpg`,

//     places: [
//       {
//         name: "Alleppey Backwaters",
//         img: `${BASE}images/alleppey.jpg`,
//         desc:
//           "Famous for houseboat cruises through palm-lined canals, offering peaceful village life views."
//       },
//       {
//         name: "Kumarakom",
//         img: `${BASE}images/kumarakom.jpg`,
//         desc:
//           "A luxury backwater destination known for bird sanctuary and sunset views."
//       },
//       {
//         name: "Vembanad Lake",
//         img: `${BASE}images/vembanad.jpg`,
//         desc:
//           "The longest lake in India, hosting the famous Nehru Trophy Boat Race."
//       }
//     ],

//     reviews: [
//       {
//         name: "Suresh Iyer",
//         rating: 4.8,
//         comment: "Most peaceful vacation I’ve ever had."
//       },
//       {
//         name: "Menon",
//         rating: 4.7,
//         comment: "Houseboat stay was magical and relaxing."
//       }
//     ]
//   }
// };



// function PackageDetails() {
//   const { id } = useParams();
//   // const navigate = useNavigate(); // ✅ ADDED
//   const [showBooking, setShowBooking] = useState(false);

//   const data = packageData[id];

//   if (!data) {
//     return <h2 style={{ textAlign: "center" }}>Package not found</h2>;
//   }

//   return (
//     <div className="details-page">
//       {/* HERO */}
//       <div
//         className="details-hero"
//         style={{ backgroundImage: `url(${data.hero})` }}
//       >
//         <div className="overlay">
//           <h1>{data.title}</h1>
//           <p>
//             {data.country} • {data.duration} • {data.price}
//           </p>
//         </div>
//       </div>

//       {/* PLACES */}
//       <section className="places-section">
//         <h2>Top Places to Visit</h2>
//         <div className="places-grid">
//           {data.places.map((p, i) => (
//             <div className="place-card" key={i}>
//               <img src={p.img} alt={p.name} />
//               <h3>{p.name}</h3>
//               <p>{p.desc}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* REVIEWS */}
//       <section className="reviews-section">
//         <h2>⭐ Traveler Reviews</h2>
//         <div className="reviews-grid">
//           {data.reviews.map((r, i) => (
//             <div className="review-card" key={i}>
//               <h4>{r.name}</h4>
//               <p className="rating">⭐ {r.rating} / 5</p>
//               <p className="comment">“{r.comment}”</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* BOOK NOW */}
//       <div className="book-now-wrapper">
//         <button className="book-btn" onClick={() => setShowBooking(true)}>
//           Book Now
//         </button>
//       </div>

//       {showBooking && (
//         <BookingModal
//           destination={data.title}
//           onClose={() => setShowBooking(false)}
//         />
//       )}
//     </div>
//   );
// }

// export default PackageDetails;



import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import "./PackageDetails.css";

const BASE = import.meta.env.BASE_URL;

const packageData = {
  /* ================= GOA ================= */
  goa: {
    title: "Goa Beach Escape",
    country: "India",
    duration: "5 Days / 4 Nights",
    price: "₹18,000",
    hero: `${BASE}images/goa.jpg`,

    places: [
      {
        name: "Baga Beach",
        img: `${BASE}images/baga.jpg`,
        desc:
          "Baga Beach is Goa’s most vibrant beach, famous for nightlife, beach parties, water sports, and international visitors."
      },
      {
        name: "Calangute Beach",
        img: `${BASE}images/calangute.jpg`,
        desc:
          "Known as the Queen of Beaches, Calangute offers shopping streets, calm waves, and family-friendly atmosphere."
      },
      {
        name: "Dudhsagar Falls",
        img: `${BASE}images/dudhsagar.jpg`,
        desc:
          "One of India’s tallest waterfalls, surrounded by dense forests and scenic railway bridges."
      }
    ],

    reviews: [
      {
        name: "Rohit Sharma",
        rating: 5,
        comment: "Goa nightlife and beaches were unforgettable!"
      },
      {
        name: "Ananya Patel",
        rating: 4.6,
        comment: "Perfect mix of relaxation and fun."
      }
    ]
  },

  /* ================= KERALA ================= */
  kerala: {
    title: "Kerala Backwaters Retreat",
    country: "India",
    duration: "6 Days / 5 Nights",
    price: "₹22,000",
    hero: `${BASE}images/kerala.jpg`,

    places: [
      {
        name: "Alleppey Backwaters",
        img: `${BASE}images/alleppey.jpg`,
        desc:
          "Famous for houseboat cruises through palm-lined canals, offering peaceful village life views."
      },
      {
        name: "Kumarakom",
        img: `${BASE}images/kumarakom.jpg`,
        desc:
          "A luxury backwater destination known for bird sanctuary and sunset views."
      },
      {
        name: "Vembanad Lake",
        img: `${BASE}images/vembanad.jpg`,
        desc:
          "The longest lake in India, hosting the famous Nehru Trophy Boat Race."
      }
    ],

    reviews: [
      {
        name: "Suresh Iyer",
        rating: 4.8,
        comment: "Most peaceful vacation I’ve ever had."
      },
      {
        name: "Menon",
        rating: 4.7,
        comment: "Houseboat stay was magical and relaxing."
      }
    ]
  }
};

function PackageDetails() {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ ADDED
  const [showBooking, setShowBooking] = useState(false);

  const data = packageData[id];

  if (!data) {
    return <h2 style={{ textAlign: "center" }}>Package not found</h2>;
  }

  return (
    <div className="details-page">
      {/* HERO */}
      <div
        className="details-hero"
        style={{ backgroundImage: `url(${data.hero})` }}
      >
        <div className="overlay">
          <h1>{data.title}</h1>
          <p>
            {data.country} • {data.duration} • {data.price}
          </p>
        </div>
      </div>

      {/* PLACES */}
      <section className="places-section">
        <h2>Top Places to Visit</h2>
        <div className="places-grid">
          {data.places.map((p, i) => (
            <div className="place-card" key={i}>
              <img src={p.img} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews-section">
        <h2>⭐ Traveler Reviews</h2>
        <div className="reviews-grid">
          {data.reviews.map((r, i) => (
            <div className="review-card" key={i}>
              <h4>{r.name}</h4>
              <p className="rating">⭐ {r.rating} / 5</p>
              <p className="comment">“{r.comment}”</p>
            </div>
          ))}
        </div>
      </section>

      {/* BOOK NOW */}
      <div className="book-now-wrapper">
        <button className="book-btn" onClick={() => setShowBooking(true)}>
          Book Now
        </button>
      </div>

      {/* BOOKING MODAL */}
      {showBooking && (
        <BookingModal
          destination={data.title}
          onClose={() => setShowBooking(false)}
          onConfirm={() => navigate("/payment")} // ✅ PAYMENT REDIRECT
        />
      )}
    </div>
  );
}

export default PackageDetails;

