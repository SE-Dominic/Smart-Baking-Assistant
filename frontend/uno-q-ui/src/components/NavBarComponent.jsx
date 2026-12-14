import ProfileMenu from "../pages/ProfileMenu";
import { Link, useNavigate } from "react-router-dom";
import "./NavBarComponent.css";

export default function NavBarComponent() {
    const navigate = useNavigate();

    function sendToHome() { //send user back to Dashboard page
        navigate("/");
    }

    return (
        <nav className="main-nav-bar">
            <h2 onClick={sendToHome}>Smart Baking App</h2>
            <ul>
                <li><Link to="/recipes">Recipes</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
            <ProfileMenu />
        </nav>
    );
}