import React from "react";
import "./Login.css";
import ApiService from "../service/ApiService";


const Login = () => {

    const hanldeLogin =() =>{
        window.location.href = ApiService.GOOGLE_AUTH_URL;
    }

  return (
    <div className="login-container">
      <div className="weather-bg">
        <div className="sun"></div>
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
      </div>

      <div className="login-card">
        <h2>☁️ SmartWeather</h2>
        <p>Login to check today’s forecast</p>

        <input type="email" placeholder="Email" className="input-field" />
        <input type="password" placeholder="Password" className="input-field" />

        <button className="login-btn">Login</button>

        <div className="google-login">
          <button className="google-btn" onClick={hanldeLogin}>
            <img src="/images/google-logo.png" alt="Google Logo" />
            <span>Login with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
