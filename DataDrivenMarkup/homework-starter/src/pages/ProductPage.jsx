import React from 'react';
import './ProductPage.css';

import image1 from '../assets/1.png';
import image2 from '../assets/2.png';
import image3 from '../assets/3.png';
import image4 from '../assets/4.png';
import image5 from '../assets/5.png';
import image6 from '../assets/6.png';
import image7 from '../assets/7.png';
import image8 from '../assets/8.png';

const products = [
    {
        id: 1,
        image: image1,
        name: 'Звездное небо в банке',
        price: '1 200 ₽',
        oldPrice: '1 500 ₽',
    },
    {
        id: 2,
        image: image2,
        name: 'Умный цветок',
        price: '2 250 ₽',
        oldPrice: '2 500 ₽',
    },
    {
        id: 3,
        image: image3,
        name: 'Магическая свеча',
        price: '800 ₽',
    },
    {
        id: 4,
        image: image4,
        name: 'Винтажная фотокамера "Путешествие в прошлое"',
        price: '2 450 ₽',
        oldPrice: '3 500 ₽',
    },
    {
        id: 5,
        image: image5,
        name: 'Подводный дрон "Морская тайна"',
        price: '6 000 ₽',
    },
    {
        id: 6,
        image: image6,
        name: 'Космический коврик для йоги',
        price: '1 800 ₽',
        oldPrice: '2 000 ₽',
    },
    {
        id: 7,
        image: image7,
        name: 'Цифровой арт-планшет',
        price: '3 600 ₽',
        oldPrice: '4 500 ₽',
    },
    {
        id: 8,
        image: image8,
        name: 'Волшебный аудиофлакон',
        price: '1 200 ₽',
    },
];

const ProductPage = () => {
    return (
        <div className="product-grid">
            {products.map((product) => (
                <div key={product.id} className="product-card">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <div className="product-info">
                        <h2 className="product-name">{product.name}</h2>
                        <p className="product-price">
                            {product.price}{' '}
                            {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                        </p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductPage;
