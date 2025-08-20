import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ApiService from '../service/ApiService';

const Navbar = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const checkAuth = async () => {
            const auth = await ApiService.isAuthenticated();
            setIsAuthenticated(auth);
        };
        checkAuth();
    }, []); // run only once on mount

    const handleLogout = async () => {
        const isLogout = window.confirm("Are you sure to logout!");
        if (isLogout) {
            await ApiService.logout();
            navigate("/login");
            setIsAuthenticated(false); // update state after logout
        }
    };
    console.log(isAuthenticated);
    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary w-100">
            <div className="container-fluid">
                <a className="navbar-brand" href="/home" style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
                    SmartWeather
                </a>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <a className="nav-link active" href="/home">Home</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="/about">About</a>
                        </li>
                    </ul>

                    {!isAuthenticated && (
                        <Link to="/login" className="btn btn-outline-success">Login</Link>
                    )}
                    
                    {isAuthenticated && (
                        <>
                            <div style={{ display: "flex", gap: "15px", alignItems: "center" }}>
                                {/* Profile Button */}
                                <Link
                                    to="/profile"
                                    style={{
                                        padding: "10px 20px",
                                        borderRadius: "8px",
                                        border: "2px solid #28a745",
                                        backgroundColor: "transparent",
                                        color: "#28a745",
                                        fontWeight: "bold",
                                        textDecoration: "none",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = "#28a745";
                                        e.target.style.color = "#fff";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = "transparent";
                                        e.target.style.color = "#28a745";
                                    }}
                                >
                                    Profile
                                </Link>

                                {/* Logout Button */}
                                <a
                                    href="#"
                                    onClick={handleLogout}
                                    style={{
                                        padding: "10px 20px",
                                        borderRadius: "8px",
                                        backgroundColor: "#dc3545",
                                        color: "#fff",
                                        fontWeight: "bold",
                                        textDecoration: "none",
                                        cursor: "pointer",
                                        transition: "all 0.3s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.target.style.backgroundColor = "#c82333";
                                    }}
                                    onMouseLeave={(e) => {
                                        e.target.style.backgroundColor = "#dc3545";
                                    }}
                                >
                                    Logout
                                </a>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
