import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Search from "./pages/Search";
import AdminDashboard from "./pages/AdminDashboard";
import Explore from "./pages/Explore";
import Contact from "./pages/Contact";
import PackageDetails from "./pages/PackageDetails";
import HotelBooking from "./pages/HotelBooking";
import ManageBookings from "./pages/ManageBookings";
import ManageHotels from "./pages/ManageHotels";
import ManagePackages from "./pages/ManagePackages";
import ManageItineraries from "./pages/ManageItineraries";
import Payment from "./pages/Payment";
import ChatBot from "./components/ChatBot";
import TripRecommendation from "./pages/TripRecommendation";
import ItineraryBuilder from "./pages/ItineraryBuilder";
import BookingHistory from "./pages/BookingHistory";
import Invoice from "./pages/Invoice";
import MainLayout from "./layouts/MainLayout";
import Visa from "./pages/Visa";
import ApplyVisa from "./pages/ApplyVisa";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
      <Route element={<MainLayout />}> 
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/search" element={<Search />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/hotel-booking" element={<HotelBooking />} />
        <Route path="/package/:id" element={<PackageDetails />} />
        <Route path="/admin/bookings" element={<ManageBookings />} />
        <Route path="/admin/hotels" element={<ManageHotels />} />
        <Route path="/admin/packages" element={<ManagePackages />} />
        <Route path="/admin/itineraries" element={<ManageItineraries />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/trip-ai" element={<TripRecommendation />} />
        <Route path="/itinerary-builder" element={<ItineraryBuilder />} />
        <Route path="/booking-history" element={<BookingHistory />} />
        <Route path="/invoice/:id" element={<Invoice />} />
        <Route path="/visa" element={<Visa />} />
        <Route path="/apply-visa/:country" element={<ApplyVisa />} />
        
      </Route>
      </Routes>
      <ChatBot />

    </BrowserRouter>
  );
}

export default App;
