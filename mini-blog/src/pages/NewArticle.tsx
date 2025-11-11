import React from 'react';
import { useNavigate } from 'react-router-dom';
import ArticleForm from '../components/ArticleForm';
import { loadArticles, saveArticles, generateId } from '../utils/storage';

const NewArticle: React.FC = () => {
    const navigate = useNavigate();

    const handleSubmit = (formData: any) => {
        const articles = loadArticles();
        const newArticle = {
            ...formData,
            id: generateId(),
            createdAt: new Date().toISOString()
        };

        const updatedArticles = [newArticle, ...articles];
        saveArticles(updatedArticles); // Sauvegarder dans localStorage

        navigate('/articles');
    };

    return (
        <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="bg-white rounded-lg shadow-lg p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">
                    Créer un nouvel article
                </h1>

                <ArticleForm onSubmit={handleSubmit} />
            </div>
        </div>
    );
};

export default NewArticle;