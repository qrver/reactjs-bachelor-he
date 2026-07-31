import React from 'react';
import ReactDOM from 'react-dom/client';
import './main.css';

import ProductPage from './pages/ProductPage';
import ShoppingList from './components/ShoppingList';

const reactRoot = ReactDOM.createRoot(document.getElementById('root'));

reactRoot.render(
    <>
        <ProductPage />
        <ShoppingList />
    </>
);
