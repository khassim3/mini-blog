Blog Manager
A personal mini-blog built with React and TypeScript, allowing you to create, read, update, and delete articles. Data is persisted locally in the browser using localStorage.

Technologies
React 18 - JavaScript library for user interfaces

TypeScript - Typed JavaScript for better code quality

Vite - Fast build tool

Tailwind CSS - Utility-first CSS framework

React Router - Navigation between pages

LocalStorage - Client-side data persistence

 Features
Main Pages
 Home - Application presentation

 Articles List - Display all articles with edit/delete options

 Article Detail - Full article view

 New Article - Creation form

Article Management
 Create - Form with validation

 Edit - Modification via modal

 Delete - With confirmation dialog

 Persistence - Automatic save to localStorage

Article Structure
typescript
{
  id: string;          // Unique identifier
  title: string;       // Title (required)
  content: string;     // Content (required)
  author: string;      // Author (required)
  category: string;    // Category (required)
  createdAt: string;   // Automatic creation date
}
 Installation
Prerequisites
Node.js (version 16 or higher)

npm or yarn

Instructions
Run this commands in the terminal
1. Clone the repository

git clone https://github.com/khassim3/mini-blog

2. Install dependencies
npm install

3. Run the application in development mode
npm run dev

4.Open in your browser
http://localhost:5173


 How to Use
1. Create an Article
Click on "Nouvel Article" in the header
Fill out the form (all fields are required)
Click "Créer"

2. View an Article
Go to the "Articles" page
Click on an article card to view details

3. Edit an Article
On the "Articles" page, click "Modifier"
Modify fields in the modal
Click "Modifier"

4. Delete an Article
On the "Articles" page, click "Supprimer"
Confirm deletion in the popup

5. Data Storage
Articles are saved in the browser's localStorage under the key blog-articles. Data persists between sessions and page reloads.

6. Change Styling
Modify the tailwind.config.js file to customize colors, fonts, etc.

Author
Mouhamad Aboul Khassime Ndao

