import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { Article } from '../types/Article';
import { loadArticles } from '../utils/storage';

const ArticleDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [article, setArticle] = React.useState<Article | null>(null);

    React.useEffect(() => {
        const articles = loadArticles();
        const foundArticle = articles.find(art => art.id === id);
        setArticle(foundArticle || null);
    }, [id]);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    if (!article) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-2xl font-bold text-gray-800 mb-4">Article non trouvé</h1>
                <Link
                    to="/articles"
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Retour aux articles
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <button
                onClick={() => navigate(-1)}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 mb-6"
            >
                ← Retour
            </button>

            <article className="bg-white rounded-lg shadow-lg p-6">
                <div className="mb-4">
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
            {article.category}
          </span>
                    <span className="text-gray-500 text-sm ml-4">
            {formatDate(article.createdAt)}
          </span>
                </div>

                <h1 className="text-3xl font-bold text-gray-800 mb-4">
                    {article.title}
                </h1>

                <p className="text-gray-600 mb-6">Par {article.author}</p>

                <div className="prose-custom">
                    <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                        {article.content}
                    </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-200">
                    <Link
                        to="/articles"
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Voir tous les articles
                    </Link>
                </div>
            </article>
        </div>
    );
};

export default ArticleDetail;