import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
                <section className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        Bienvenue sur Mon Blog
                    </h1>
                    <p className="text-lg text-gray-600 mb-8">
                        Partagez vos expériences et découvertes avec la communauté
                    </p>
                    <Link
                        to="/articles"
                        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
                    >
                        Voir les articles
                    </Link>
                </section>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-lg shadow text-center">
                        <div className="text-blue-600 text-2xl mb-3">📝</div>
                        <h3 className="text-lg font-bold mb-2">Écrivez</h3>
                        <p className="text-gray-600">
                            Partagez vos connaissances et expériences
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow text-center">
                        <div className="text-green-600 text-2xl mb-3">🔍</div>
                        <h3 className="text-lg font-bold mb-2">Découvrez</h3>
                        <p className="text-gray-600">
                            Lisez les articles de la communauté
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-lg shadow text-center">
                        <div className="text-purple-600 text-2xl mb-3">💾</div>
                        <h3 className="text-lg font-bold mb-2">Sauvegardez</h3>
                        <p className="text-gray-600">
                            Vos articles sont enregistrés localement
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;