// import ExploreNavbar from "../components/ExploreNavbar";
import "./Explore.css";

const packages = [
  // 🇮🇳 INDIA PACKAGES
  {
    title: "Goa Beach Escape",
    category: "India",
    duration: "5 Days / 4 Nights",
    price: "₹18,000",
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
  },
  {
    title: "Kerala Backwaters",
    category: "India",
    duration: "6 Days / 5 Nights",
    price: "₹22,000",
    img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
  },
  {
    title: "Manali Adventure",
    category: "India",
    duration: "4 Days / 3 Nights",
    price: "₹15,000",
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
  },

  // 🌍 INTERNATIONAL PACKAGES
  {
    title: "Dubai Luxury Tour",
    category: "International",
    duration: "5 Days / 4 Nights",
    price: "₹55,000",
    img: "https://images.unsplash.com/photo-1504274066651-8d31a536b11a"
  },
  {
    title: "Thailand Getaway",
    category: "International",
    duration: "6 Days / 5 Nights",
    price: "₹48,000",
    img: "https://images.unsplash.com/photo-1528181304800-259b08848526"
  },
  {
    title: "Bali Honeymoon",
    category: "International",
    duration: "7 Days / 6 Nights",
    price: "₹65,000",
    img: "https://images.unsplash.com/photo-1506929562872-bb421503ef21"
  },

  // 🇪🇺 EUROPE PACKAGES
  {
    title: "Paris City Tour",
    category: "Europe",
    duration: "5 Days / 4 Nights",
    price: "₹1,25,000",
    img: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34"
  },
  {
    title: "Switzerland Alps",
    category: "Europe",
    duration: "7 Days / 6 Nights",
    price: "₹1,80,000",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
  },
  {
    title: "Italy Heritage Trip",
    category: "Europe",
    duration: "6 Days / 5 Nights",
    price: "₹1,40,000",
    img: "https://images.unsplash.com/photo-1506806732259-39c2d0268443"
  }
];

function Explore() {
  return (
    <div className="explore-page">
      

      <div className="explore-header">
        <h1>Explore Destinations</h1>
        <p>Handpicked packages across India and the world</p>
      </div>

      <div className="package-grid">
        {packages.map((pkg, index) => (
          <div className="package-card" key={index}>
            <img src={pkg.img} alt={pkg.title} />

            <div className="package-content">
              <span className="package-tag">{pkg.category}</span>
              <h3>{pkg.title}</h3>
              <p>{pkg.duration}</p>
              <span className="price">{pkg.price}</span>
              <a href={`/package/${pkg.title.split(" ")[0].toLowerCase()}`}>
  <button>View Details</button>
</a>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Explore;
