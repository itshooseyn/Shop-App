import React from "react";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import MemoryIcon from "@mui/icons-material/Memory";
import DevicesOtherIcon from "@mui/icons-material/DevicesOther";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-h-screen text-white">
            <section className="px-6 pt-24 pb-14">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">

                    <div className="flex-1">
                        <h1 className="text-5xl font-extrabold leading-tight mb-6">
                            Shop Smart.<br />
                            <span className="text-blue-400">Everything in One Place.</span>
                        </h1>

                        <p className="text-gray-300 max-w-lg mb-8">
                            Clothing, computer parts, accessories and more —
                            updated daily with modern design and smooth UX.
                        </p>

                        <Link to={'/products'} className="bg-blue-400/90 hover:bg-blue-500 transition-colors text-black font-bold px-7 py-3 rounded-2xl shadow-xl">
                            View All Products
                        </Link>
                    </div>
                    <div className="flex-1 bg-white/10 backdrop-blur-2xl rounded-3xl h-72 shadow-2xl flex items-center justify-center text-gray-400">
                        Product Showcase
                    </div>

                </div>
            </section>

            <section className="px-6 pb-16">
                <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">

                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer">
                        <CheckroomIcon className="text-pink-400" />
                        <span className="font-semibold">Clothing</span>
                    </div>

                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer">
                        <MemoryIcon className="text-green-400" />
                        <span className="font-semibold">Computer Parts</span>
                    </div>

                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer">
                        <DevicesOtherIcon className="text-blue-400" />
                        <span className="font-semibold">Accessories</span>
                    </div>

                    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 flex items-center gap-4 hover:scale-105 transition-transform cursor-pointer">
                        <LocalOfferIcon className="text-yellow-400" />
                        <span className="font-semibold">Hot Deals</span>
                    </div>

                </div>
            </section>



        </div>
    );
}
