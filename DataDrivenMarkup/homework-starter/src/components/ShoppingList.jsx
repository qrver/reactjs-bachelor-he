import React from 'react';
import './ShoppingList.css';
import { useList } from '../hooks/useList';

const ShoppingList = () => {
    const {
        items,
        addItem,
        toggleItem,
        updateItem,
        removeItem,
    } = useList([
        { id: 1, text: 'Хлеб', completed: false },
        { id: 2, text: 'Молоко', completed: true },
        { id: 3, text: 'Сметана', completed: false },
    ]);

    return (
        <div className="shopping-list">
            <h1>Список покупок</h1>
            <ul>
                {items.map((item) => (
                    <li
                        key={item.id}
                        className={`shopping-item ${item.completed ? 'completed' : ''}`}
                        tabIndex="0"
                        onKeyDown={(e) => {
                            if (e.key === 'Enter') toggleItem(item.id);
                        }}
                    >
                        <label>
                            <input
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => toggleItem(item.id)}
                            />
                            <input
                                type="text"
                                value={item.text}
                                onChange={(e) => updateItem(item.id, e.target.value)}
                                onBlur={() => {
                                    if (item.text.trim() === '') removeItem(item.id);
                                }}
                                autoFocus={item.text === ''}
                            />
                        </label>
                    </li>
                ))}
            </ul>
            <button className="add-item-button" onClick={addItem}>
                Новый элемент
            </button>
        </div>
    );
};

export default ShoppingList;
