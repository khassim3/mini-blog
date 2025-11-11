import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
    const location = useLocation();

    return (
        <header className="bg-blue-600 text-white shadow-md">
            <div className="container mx-auto px-4 py-3">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold">
                        Mon Blog
                    </Link>

                    <nav className="flex space-x-4">
                        <Link
                            to="/"
                            className={`px-3 py-2 rounded ${
                                location.pathname === '/' ? 'bg-blue-700' : 'hover:bg-blue-500'
                            }`}
                        >
                            Accueil
                        </Link>
                        <Link
                            to="/articles"
                            className={`px-3 py-2 rounded ${
                                location.pathname === '/articles' ? 'bg-blue-700' : 'hover:bg-blue-500'
                            }`}
                        >
                            Articles
                        </Link>
                        <Link
                            to="/new"
                            className={`px-3 py-2 rounded ${
                                location.pathname === '/new' ? 'bg-blue-700' : 'hover:bg-blue-500'
                            }`}
                        >
                            Nouveau
                        </Link>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;