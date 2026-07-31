import { useState } from 'react';

let nextId = 0;

export function useList() {
  const [list, setList] = useState([]);

  /** Создать новый элемент. */
  const createItem = () => {
    const id = ++nextId;
    setList((prev) => [...prev, { id, title: '', done: false }]);
  };

  /**
   * Установить заголовок элемента.
   *
   * @param id - ID элемента.
   * @param title - Заголовок элемента.
   */
  const setItemTitle = (id, title) => {
    setList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, title } : item)),
    );
  };

  /**
   * Переключить выполненность элемента.
   *
   * @param id - ID элемента.
   */
  const toggleItem = (id) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item,
      ),
    );
  };

  /**
   * Удалить элемент.
   *
   * @param id - ID элемента.
   */
  const deleteItem = (id) => {
    setList((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    list,
    createItem,
    setItemTitle,
    toggleItem,
    deleteItem,
  };
}
