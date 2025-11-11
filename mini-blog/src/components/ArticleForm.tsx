import React, { useState, useEffect } from 'react';
import type { Article } from '../types/Article';

interface ArticleFormData {
    title: string;
    content: string;
    author: string;
    category: string;
}

interface ArticleFormProps {
    article?: Article;
    onSubmit: (data: ArticleFormData) => void;
    onCancel?: () => void;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ article, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState<ArticleFormData>({
        title: '',
        content: '',
        author: '',
        category: ''
    });

    const [errors, setErrors] = useState<Partial<ArticleFormData>>({});

    useEffect(() => {
        if (article) {
            setFormData({
                title: article.title,
                content: article.content,
                author: article.author,
                category: article.category
            });
        }
    }, [article]);

    const validateForm = (): boolean => {
        const newErrors: Partial<ArticleFormData> = {};

        if (!formData.title.trim()) newErrors.title = 'Titre requis';
        if (!formData.content.trim()) newErrors.content = 'Contenu requis';
        if (!formData.author.trim()) newErrors.author = 'Auteur requis';
        if (!formData.category.trim()) newErrors.category = 'Catégorie requise';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Titre *
                </label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Titre de l'article"
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Auteur *
                </label>
                <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Votre nom"
                />
                {errors.author && <p className="text-red-500 text-sm mt-1">{errors.author}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Catégorie *
                </label>
                <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Choisir une catégorie</option>
                    <option value="Technologie">Technologie</option>
                    <option value="Études">Études</option>
                    <option value="Travail">Travail</option>
                    <option value="Voyage">Voyage</option>
                    <option value="Autre">Autre</option>
                </select>
                {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contenu *
                </label>
                <textarea
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows={6}
                    className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Contenu de l'article..."
                />
                {errors.content && <p className="text-red-500 text-sm mt-1">{errors.content}</p>}
            </div>

            <div className="flex justify-end space-x-3">
                {onCancel && (
                    <button
                        type="button"
                        onClick={onCancel}
                        className="px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50"
                    >
                        Annuler
                    </button>
                )}
                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    {article ? 'Modifier' : 'Créer'}
                </button>
            </div>
        </form>
    );
};

export default ArticleForm;