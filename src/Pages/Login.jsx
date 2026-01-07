import React, { useState } from 'react';
import { FaUser, FaLock } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    function handleLogin(e) {
        e.preventDefault()
        console.log('clicked')
    }

    return (
        <div className="py-30 flex items-center justify-center px-6 ">
            <div className="absolute inset-0 backdrop-blur-xl bg-black/40" />

            <div className="relative w-full max-w-md">
                {/* کارت لاگین */}
                <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl shadow-2xl p-10 text-center">
                    <h1 className="text-5xl font-extrabold text-white lalezar mb-2 drop-shadow-lg">
                        Login
                    </h1>
                    <p className="text-green-200 text-lg mb-10 mt-5">Welcome to Hossein Store</p>

                    <form className="space-y-6">
                        <div className="relative">
                            <FaUser className="absolute left-4 top-4 text-green-400 text-xl" />
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="write your email @_@"
                                className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/30 rounded-2xl text-white placeholder-green-200 focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-400/30 transition"
                            />
                        </div>

                        <div className="relative">
                            <FaLock className="absolute left-4 top-4 text-green-400 text-xl" />
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="set some password : )"
                                className="w-full pl-12 pr-6 py-4 bg-white/10 border border-white/30 rounded-2xl text-white placeholder-green-200 focus:outline-none focus:border-green-400 focus:ring-4 focus:ring-green-400/30 transition"
                            />
                        </div>

                        <button type="submit" className="w-full bg-linear-to-r from-green-500 to-green-600 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-green-500/50 hover:-translate-y-1 transition-all duration-300"
                            onClick={(e) => handleLogin(e)}
                        >
                            Let's Go
                        </button>
                    </form>
                    <div className="mt-8 text-sm text-gray-300">
                        <p>
                            Don't have an account ?
                            <Link to={''} className="text-green-400 font-semibold hover:underline px-1">
                                SignUp now !
                            </Link>
                        </p>
                        <Link to={'/resetPassword'} className="block mt-3 text-green-300 hover:underline">
                            forgot my password
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}