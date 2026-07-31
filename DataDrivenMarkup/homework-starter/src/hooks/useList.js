import { useState, useCallback } from 'react';

export const useList = (initialItems) => {
    const [items, setItems] = useState(initialItems);

    const addItem = useCallback(() => {
        const newItem = { id: Date.now(), text: '', completed: false };
        setItems((prevItems) => [...prevItems, newItem]);
    }, []);

    const toggleItem = useCallback((id) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    }, []);

    const updateItem = useCallback((id, newText) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.id === id ? { ...item, text: newText } : item
            )
        );
    }, []);

    const removeItem = useCallback((id) => {
        setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    }, []);

    return {
        items,
        addItem,
        toggleItem,
        updateItem,
        removeItem,
    };
};
