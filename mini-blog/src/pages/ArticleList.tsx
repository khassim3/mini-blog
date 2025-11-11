import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import type { Article } from '../types/Article';
import Modal from '../components/Modal';
import ArticleForm from '../components/ArticleForm';
import { loadArticles, saveArticles, generateId } from '../utils/storage';

const ArticleList: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [editingArticle, setEditingArticle] = useState<Article | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Charger les articles au démarrage
    useEffect(() => {
        const loadedArticles = loadArticles();
        setArticles(loadedArticles);
    }, []);

    const handleCreateArticle = (formData: any) => {
        const newArticle: Article = {
            ...formData,
            id: generateId(),
            createdAt: new Date().toISOString()
        };

        const updatedArticles = [newArticle, ...articles];
        setArticles(updatedArticles);
        saveArticles(updatedArticles);
        setIsModalOpen(false);
    };

    const handleUpdateArticle = (formData: any) => {
        if (editingArticle) {
            const updatedArticles = articles.map(article =>
                article.id === editingArticle.id
                    ? { ...article, ...formData }
                    : article
            );
            setArticles(updatedArticles);
            saveArticles(updatedArticles);
            setIsModalOpen(false);
            setEditingArticle(null);
        }
    };

    const handleDeleteArticle = (id: string) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
            const updatedArticles = articles.filter(article => article.id !== id);
            setArticles(updatedArticles);
            saveArticles(updatedArticles);
        }
    };

    const handleEditClick = (article: Article) => {
        setEditingArticle(article);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingArticle(null);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('fr-FR');
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Tous les articles</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Nouvel Article
                </button>
            </div>

            {articles.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg mb-4">Aucun article pour le moment</p>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Créer le premier article
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {articles.map(article => (
                        <div key={article.id} className="group">

                            <Link
                                to={`/articles/${article.id}`}
                                className="block mb-2"
                            >
                                <div className="bg-white rounded-lg shadow-md p-4 border hover:shadow-lg transition cursor-pointer h-full">

                                    <div className="flex justify-between items-start mb-3">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {article.category}
                    </span>
                                        <span className="text-gray-500 text-sm">
                      {formatDate(article.createdAt)}
                    </span>
                                    </div>

                                    {/* Titre de l'article */}
                                    <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                                        {article.title}
                                    </h3>

                                    {/* Extrait du contenu */}
                                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                                        {article.content.substring(0, 100)}
                                    </p>

                                    {/* Auteur */}
                                    <div className="mt-auto">
                                        <span className="text-gray-700 text-sm">Par {article.author}</span>
                                    </div>
                                </div>
                            </Link>

                            {/* Boutons d'action (EN DEHORS du Link) */}
                            <div className="flex justify-end space-x-2">
                                <button
                                    onClick={() => handleEditClick(article)}
                                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm hover:bg-yellow-600 transition"
                                >
                                    Modifier
                                </button>
                                <button
                                    onClick={() => handleDeleteArticle(article.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Modale pour créer/modifier un article */}
            <Modal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                title={editingArticle ? "Modifier l'article" : "Créer un article"}
            >
                <ArticleForm
                    article={editingArticle || undefined}
                    onSubmit={editingArticle ? handleUpdateArticle : handleCreateArticle}
                    onCancel={handleCloseModal}
                />
            </Modal>
        </div>
    );
};

export default ArticleList;