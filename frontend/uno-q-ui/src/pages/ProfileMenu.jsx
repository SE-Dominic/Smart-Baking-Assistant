import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { user } from "../js/profileData";
import "./ProfileMenu.css";

export default function ProfileMenu() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        if (!isOpen) return undefined;

        function closeOnEscape(event) {
            if (event.key === "Escape") setIsOpen(false);
        }

        document.addEventListener("keydown", closeOnEscape);
        return () => document.removeEventListener("keydown", closeOnEscape);
    }, [isOpen]);

    return (
        <>
            <button
                className="profile-button"
                type="button"
                aria-label="Open profile information"
                aria-expanded={isOpen}
                aria-controls="profile-sidebar"
                title="Open profile information"
                onClick={() => setIsOpen((open) => !open)}
            >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="3.5" />
                    <path d="M5.5 20c.5-3.5 2.8-5.5 6.5-5.5s6 2 6.5 5.5" />
                </svg>
            </button>

            {isOpen && (
                <>
                    <button
                        className="profile-sidebar-backdrop"
                        type="button"
                        aria-label="Close profile information"
                        onClick={() => setIsOpen(false)}
                    />
                    <aside
                        className="profile-sidebar"
                        id="profile-sidebar"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="profile-sidebar-heading"
                    >
                        <div className="profile-sidebar-header">
                            <div>
                                <p className="profile-sidebar-eyebrow">Your account</p>
                                <h2 id="profile-sidebar-heading">{user.name}</h2>
                            </div>
                            <button
                                className="profile-sidebar-close"
                                type="button"
                                aria-label="Close profile information"
                                onClick={() => setIsOpen(false)}
                            >
                                ×
                            </button>
                        </div>

                        <dl className="profile-sidebar-details">
                            <div>
                                <dt>Username</dt>
                                <dd>@{user.username}</dd>
                            </div>
                            <div>
                                <dt>Email</dt>
                                <dd>{user.email}</dd>
                            </div>
                            <div>
                                <dt>Dietary preferences</dt>
                                <dd>{user.dietaryPreferences}</dd>
                            </div>
                        </dl>

                        <Link
                            className="profile-page-link"
                            to="/profile"
                            onClick={() => setIsOpen(false)}
                        >
                            View full profile
                        </Link>
                    </aside>
                </>
            )}
        </>
    );
}
