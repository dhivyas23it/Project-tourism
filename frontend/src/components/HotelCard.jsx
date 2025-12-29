function HotelCard({ hotel }) {
  return (
    <div className="card">
      <h3>{hotel.name}</h3>
      <p>📍 {hotel.location}</p>
      <p>💰 ₹{hotel.price} / night</p>
      <button>Book Hotel</button>
    </div>
  );
}

export default HotelCard;
