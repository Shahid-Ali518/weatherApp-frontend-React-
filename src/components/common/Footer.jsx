import React from 'react'
import "./Footer.css";

const Footer = () => {
  return (
    
    <div>

        <footer className="footer">
            <div className="footer-content">
               <span>SmartWeather | All rights reserved &copy; {new Date().getFullYear()}</span>
            </div>
        </footer>
      
    </div>
  )
}

export default Footer;
