import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const PrimaryNav = () => {
    const [expanded, setExpanded] = useState(false);
    const nav = useNavigate();

    const toggleNav = () => {
        setExpanded(!expanded);
    };

    const handleLogout = () => {
        Cookies.remove("jwt_token");
        nav("/login");
    };

    return (
        <nav
            className="navbar navbar-expand-lg navbar-light"
            style={{ backgroundColor: "#9ACEFF" }}
        >
            <div className="container-fluid">
                <img
                    className="website-logo"
                    style={{ width: "120px" }}
                    src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
                    alt="website logo"
                />
                <button className="navbar-toggler" type="button" onClick={toggleNav}>
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${expanded ? "show" : ""}`}>
                    <ul className="navbar-nav ms-auto rounded">

                        <li className="nav-item">
                            <div id="google_translate_element" className="translate"></div>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/">
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/products">
                                Products
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/cart">
                                Cart
                            </NavLink>
                        </li>
                       
                        <li className="nav-item">
                            <button
                                type="button"
                                className="btn btn-danger text-black"
                                onClick={handleLogout}
                            >
                                <img
                                    src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-log-out-img.png"
                                    alt="logout icon"
                                    style={{ width: "30px" }}
                                />
                                Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default PrimaryNav;
