import React from "react";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="sticky top-4 z-50 mx-4">
            <div className="backdrop-blur-xl bg-white/10 rounded-3xl shadow-2xl px-8 py-4 flex items-center justify-between text-white">

                {/* Logo */}
                <div className="flex items-center gap-2 font-extrabold text-xl">
                    <ShoppingBagIcon className="text-blue-400" fontSize="large" />
                    <span>Hossein Store</span>
                </div>

                {/* Navigation */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
                    <Link to="/" className="flex items-center gap-1 hover:text-blue-400 transition-colors" >
                        <HomeOutlinedIcon fontSize="small" />
                        Home
                    </Link>

                    <Link to={'/products'} className="flex items-center gap-1 hover:text-blue-400 transition-colors" >
                        <ShoppingBagIcon fontSize="small" />
                        Products
                    </Link>

                    <Link to="/about" className="flex items-center gap-1 hover:text-blue-400 transition-colors" >
                        <InfoOutlinedIcon fontSize="small" />
                        About Us
                    </Link>
                </nav>

                {/* Auth Button */}
                <Link to={'/login'} className="bg-blue-400/80 hover:bg-blue-500 transition-colors text-black font-bold px-5 py-2 rounded-2xl shadow-lg">
                    Login / Register
                </Link>

            </div>
        </header>
    );
}
