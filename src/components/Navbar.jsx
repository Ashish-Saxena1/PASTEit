import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
    const [open, setOpen] = useState(false);

    return (

        <nav className="sticky top-0 z-50 flex justify-between items-center px-6 sm:px-10 py-3 bg-neutral-900 text-white shadow-md">

            {/* Left Logo */}
            <div className="text-2xl font-bold tracking-wide">
                PASTE<span className="text-green-500">it</span>
            </div>


            <button
                className="sm:hidden text-white focus:outline-none"
                onClick={() => setOpen(!open)}
            >
                <FontAwesomeIcon icon={open ? faXmark : faBars} size="lg" />
            </button>

            {/* Links */}
            <div
                className={`flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 text-lg font-medium absolute sm:static bg-green-600 sm:bg-transparent w-full sm:w-auto left-0 sm:left-auto top-[60px] sm:top-auto p-4 sm:p-0 transition-all duration-300 ease-in-out ${open ? "opacity-100 visible" : "opacity-0 invisible sm:visible sm:opacity-100"
                    }`}>
                <NavLink
                    to="/"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                        `hover:text-green-500 transition-colors duration-200 ${isActive ? "border-b-2 border-white pb-1" : ""
                        }`
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/paste"
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                        `hover:text-green-500 transition-colors duration-200 ${isActive ? "border-b-2 border-white pb-1" : ""
                        }`
                    }
                >
                    Pastes
                </NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
