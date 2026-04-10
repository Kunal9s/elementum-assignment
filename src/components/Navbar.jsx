import { useState } from "react";
import "./navbar.css";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    return (
        <>
        <nav className="navbar">
            <div className="logo">Elementum</div>
            <ul className="nav-links">
                <li>Home</li>
                <li>Studio</li>
                <li>Services</li>
                <li>Contact</li>
                <li>FAQs</li>
            </ul>
            <div className="hamburger" onClick={() => setOpen(true)}>
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>

        <div className={`sidebar ${open ? "active" : ""}`}>
            <button className="close-btn" onClick={() => setOpen(false)}>✕</button>
            <ul>
                <li>Home</li>
                <li>Studio</li>
                <li>Services</li>
                <li>Contact</li>
                <li>FAQs</li>
            </ul>

        </div>
        </>

    )
}

export default Navbar;