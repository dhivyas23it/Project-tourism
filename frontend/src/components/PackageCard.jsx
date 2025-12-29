function PackageCard({ pack }) {
  return (
    <div className="card">
      <h3>{pack.title}</h3>
      <p>📍 {pack.destination}</p>
      <p>🕒 {pack.days} days</p>
      <p>💰 ₹{pack.price}</p>
      <button>Book Package</button>
    </div>
  );
}

export default PackageCard;
