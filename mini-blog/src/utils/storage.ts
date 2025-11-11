import type { Article } from '../types/Article';

const STORAGE_KEY = 'blog-articles';

// Charger les articles depuis le localStorage
export const loadArticles = (): Article[] => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            return JSON.parse(stored);
        }
    } catch (error) {
        console.log('Erreur de chargement des articles');
    }
    return [];
};

// Sauvegarder les articles dans le localStorage
export const saveArticles = (articles: Article[]): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
        console.log('Articles sauvegardés:', articles.length); // Pour debug
    } catch (error) {
        console.log('Erreur de sauvegarde des articles');
    }
};

// Générer un ID simple
export const generateId = (): string => {
    return Date.now().toString();
};