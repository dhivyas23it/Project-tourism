import { useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaFacebookF,
} from "react-icons/fa";
import "./Register.css";

function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();
    setLoading(true);

    // simulate API call
    setTimeout(() => {
      setLoading(false);
      alert("Registered successfully (demo)");
    }, 2000);
  };

  const handleSocial = (provider) => {
    setLoading(true);

    // placeholder for OAuth
    setTimeout(() => {
      setLoading(false);
      alert(`${provider} OAuth coming soon 🚀`);
    }, 1500);
  };

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Create Your Account</h2>
        <p>Join EliteVoyage and start your journey ✨</p>

        <form className="register-form" onSubmit={handleRegister}>
          <div className="name-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>

          <input type="email" placeholder="Email Address" required />

          {/* Password */}
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              required
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="password-field">
            <input
              type={showConfirm ? "text" : "password"}
              placeholder="Confirm Password"
              required
            />
            <span onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          {/* REGISTER BUTTON */}
          <button className="register-btn" disabled={loading}>
            {loading ? <span className="spinner"></span> : "Register"}
          </button>
        </form>

        {/* DIVIDER */}
        <div className="divider">
          <span>OR sign up with</span>
        </div>

        {/* SOCIAL SIGNUP */}
        <div className="social-signup">
          <button
            type="button"
            className="google-btn"
            onClick={() => handleSocial("Google")}
            disabled={loading}
          >
            {loading ? (
              <span className="spinner small"></span>
            ) : (
              <>
                <FaGoogle className="social-icon google-icon" />
                Sign up with Google
              </>
            )}
          </button>

          <button
            type="button"
            className="facebook-btn"
            onClick={() => handleSocial("Facebook")}
            disabled={loading}
          >
            {loading ? (
              <span className="spinner small"></span>
            ) : (
              <>
                <FaFacebookF className="social-icon facebook-icon" />
                Sign up with Facebook
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
