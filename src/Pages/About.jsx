import React from "react";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import MemoryIcon from "@mui/icons-material/Memory";
import ShoppingCartCheckoutIcon from "@mui/icons-material/ShoppingCartCheckout";

export default function About() {
    return (
        <div className="min-h-screen flex justify-center items-center  p-6">

            <div className="max-w-6xl w-full bg-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl p-10 text-white">

                {/* Title */}
                <h1 className="text-4xl font-extrabold text-center mb-6">
                    About <span className="text-blue-400">Our Store</span>
                </h1>

                <p className="text-center text-gray-300 max-w-3xl mx-auto mb-14 leading-7">
                    We are a modern online store where fashion meets technology.
                    From everyday clothing to professional computer components,
                    we bring everything together in one clean and simple experience.
                </p>

                {/* Feature Cards */}
                <div className="grid md:grid-cols-3 gap-8">

                    <div className="bg-white/10 rounded-2xl p-6 text-center hover:scale-105 transition-transform">
                        <CheckroomIcon className="text-pink-400 mb-4" fontSize="large" />
                        <h3 className="text-xl font-bold mb-2">Clothing & Lifestyle</h3>
                        <p className="text-gray-300 text-sm leading-6">
                            Trendy outfits, casual wear and everyday essentials —
                            selected for comfort, quality and modern style.
                        </p>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-6 text-center hover:scale-105 transition-transform">
                        <MemoryIcon className="text-green-400 mb-4" fontSize="large" />
                        <h3 className="text-xl font-bold mb-2">Computer Parts</h3>
                        <p className="text-gray-300 text-sm leading-6">
                            From CPUs and GPUs to accessories and gadgets,
                            built for gamers, developers and everyday users.
                        </p>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-6 text-center hover:scale-105 transition-transform">
                        <ShoppingCartCheckoutIcon className="text-blue-400 mb-4" fontSize="large" />
                        <h3 className="text-xl font-bold mb-2">One Smart Experience</h3>
                        <p className="text-gray-300 text-sm leading-6">
                            A fast, simple and secure shopping experience —
                            modern UI, smooth animations and easy checkout.
                        </p>
                    </div>

                </div>


            </div>
        </div>
    );
}
