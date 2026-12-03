import { Link } from "react-router-dom";
import "./Dashboard.css";
import "./Profile.css";
import ProfileMenu from "./ProfileMenu";
import { user } from "../js/profileData";

const profileDetails = [
    ["Username", user.username],
    ["Email", user.email],
    ["Baking experience", user.bakingExperience],
    ["Dietary preferences", user.dietaryPreferences],
    ["Allergies", user.allergies],
    ["Member since", user.memberSince],
];

function FavoriteRecipePlaceholders() { //temporary placeholder until databaes implementation
    return (
        <div
            className="profile-favorite-grid"
            aria-label="Favorite recipes will appear here when connected"
        >
            {Array.from({ length: 3 }, (_, index) => ( //place 3 placeholders
                <article className="profile-favorite-card" key={index} aria-hidden="true">
                    <div className="recipe-image-wrapper skeleton-shimmer" />
                    <div className="skeleton-title skeleton-shimmer" />
                </article>
            ))}
        </div>
    );
}

export default function ProfilePage() {
    return (
        <div className="profile-page">
            <nav className="main-nav-bar" aria-label="Main navigation">
                <h2>Smart Baking App</h2>
                <ul>
                    <li><Link to="/">Recipes</Link></li>
                    <li><Link to="/about">About</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
                <ProfileMenu />
            </nav>

            <header className="profile-heading">
                <div className="profile-avatar" aria-hidden="true">
                    DU
                </div>
                <div>
                    <p className="profile-eyebrow">User</p>
                    <h1>{user.name}</h1>
                    <p className="profile-username">@{user.username}</p>
                </div>
            </header>

            <section className="profile-details" aria-labelledby="profile-details-heading">
                <h2 id="profile-details-heading">Your information</h2>
                <dl>
                    {profileDetails.map(([label, value]) => (
                        <div className="profile-detail" key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                </dl>
            </section>

            <section className="profile-favorites" aria-labelledby="profile-favorites-heading">
                <div className="profile-section-heading">
                    <div>
                        <h2 id="profile-favorites-heading">Favorite recipes</h2>
                        <p></p>
                    </div>
                </div>
                <FavoriteRecipePlaceholders />
            </section>
        </div>
    );
}