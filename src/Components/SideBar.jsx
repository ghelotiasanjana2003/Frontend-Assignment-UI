import "./SideBar.css";
import {
    FaFileAlt,
    FaGavel,
    FaRedo,
    FaSearch,
    FaMapMarkerAlt,
    FaBell,
    FaBookmark,
    FaStar,
    FaWallet,
} from "react-icons/fa";

import { NavLink } from "react-router-dom";

function SideBar() {

    const menuItems = [
        { name: "documents", icon: FaFileAlt, path: "/documents" },
        { name: "legal", icon: FaGavel, path: "/legal" },
        { name: "refresh", icon: FaRedo, path: "/refresh" },
        { name: "search", icon: FaSearch, path: "/search" },
        { name: "location", icon: FaMapMarkerAlt, path: "/location" },
        { name: "notifications", icon: FaBell, path: "/notifications" },
        { name: "bookmarks", icon: FaBookmark, path: "/bookmarks" },
        { name: "favorites", icon: FaStar, path: "/favorites" },
    ];

    return (
        <aside className="sidebar">

            {/* LOGO → HOME */}
            <NavLink
                to="/"
                className={({ isActive }) =>
                    `sidebar-logo ${isActive ? "active" : ""}`
                }
            >
                {({ isActive }) => (
                    <>
                        <img
                            className="sidebar-logo-img"
                            src={process.env.PUBLIC_URL + "/assets/logo.png"}
                            alt="logo"
                        />

                        {isActive && (
                            <div className="active-bar">
                                <img
                                    src={
                                        process.env.PUBLIC_URL +
                                        "/assets/box.png"
                                    }
                                    alt=""
                                />
                            </div>
                        )}
                    </>
                )}
            </NavLink>


            {/* MENU */}
            <div className="sidebar-menu">

                {menuItems.map((item, i) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={i}
                            to={item.path}
                            className={({ isActive }) =>
                                `sidebar-item ${isActive ? "active" : ""}`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <Icon />

                                    <span className="tooltip">
                                        {item.name}
                                    </span>

                                    {/* Show only when active */}
                                    {isActive && (
                                        <div className="active-bar">
                                            <img
                                                src={
                                                    process.env.PUBLIC_URL +
                                                    "/assets/box.png"
                                                }
                                                alt=""
                                            />
                                        </div>
                                    )}
                                </>
                            )}
                        </NavLink>
                    );
                })}


            </div>

            {/* PROFILE */}
            <div className="sidebar-profile">
                <img
                    src="https://i.imgur.com/1X6R0Qk.png"
                    alt="user"
                />
            </div>

        </aside>
    );
}

export default SideBar;
