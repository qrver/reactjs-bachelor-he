# React: учебные проекты

Сборник учебных проектов, демонстрирующих ключевые концепции и паттерны разработки на React. Каждый модуль представляет собой самостоятельное мини-приложение, покрывающее отдельную тему: от data-driven рендеринга до тестирования компонентов.

## Модули

| Модуль                              | Описание                                                                                | Технологии                                  |
| ----------------------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------- |
| **DataDrivenMarkup**                | Магазин чудес -- data-driven верстка, рендеринг коллекций по данным                     | React, Vite, JSX                            |
| **DataInApplication**               | Личные заметки -- fullstack-приложение с авторизацией, JWT-токенами и CRUD заметок      | React, Express, TypeScript, JWT, lowdb, Zod |
| **LogicInComponents**               | Список покупок -- логика в компонентах, кастомные хуки, управление локальным состоянием | React, Vite, JSX                            |
| **ProjectStructureAndBasePatterns** | FoodFinder -- структура проекта, работа с API (json-server), TypeScript, SVG-компоненты | React, TypeScript, Vite, json-server        |
| **Routing**                         | Music App -- маршрутизация с React Router v6, URL-параметры для поиска и фильтрации     | React, TypeScript, React Router, Jest       |
| **Testing**                         | Конструктор пиццы -- тестирование компонентов, unit-тесты утилит, data-testid атрибуты  | React, TypeScript, Jest                     |

## Структура проекта

```bash
tree -L 2
```

```bash
├── DataDrivenMarkup/homework-starter/ # Data-driven markup
├── DataInApplication/homework-starter/ # Fullstack notes app
│   ├── client/ # React SPA
│   └── server/ # Express API
├── LogicInComponents/homework-starter/ # Component logic
├── ProjectStructureAndBasePatterns/homework-starter/ # Project patterns
├── Routing/homework-starter/ # React Router
└── Testing/ # Component testing
```

## Требования

- Node.js >= 18
- npm >= 9

## Запуск

Каждый модуль запускается независимо. Перейдите в директорию модуля и выполните:

```bash
npm install
npm run dev
```

### DataInApplication (fullstack)

Требуется запуск сервера и клиента одновременно:

```bash
# Терминал 1 -- сервер
cd DataInApplication/homework-starter/server
npm install
npm run dev

# Терминал 2 -- клиент
cd DataInApplication/homework-starter/client
npm install
npm run dev
```

Тестовые учётные данные: `test@example.com` / `test`.

### ProjectStructureAndBasePatterns

Модуль использует json-server для имитации API. Команда `npm run dev` запускает и сервер, и клиент через `concurrently`.

### Routing

```bash
cd Routing/homework-starter
npm install
npm run dev # режим разработки
npm test # запуск тестов
```

### Testing

```bash
cd Testing
npm install
npm run dev # режим разработки
```

## Технологический стек

- **Runtime:** Node.js, TypeScript, JavaScript (JSX)
- **UI:** React 18, ReactDOM
- **Сборка:** Vite 4–5
- **Маршрутизация:** React Router v6
- **Сервер:** Express, json-server
- **Валидация:** Zod
- **Аутентификация:** JWT (jsonwebtoken), httpOnly cookies
- **Хранение данных:** lowdb (JSON-файлы), localStorage
- **Тестирование:** Jest, React Testing Library
- **Инструменты:** ESLint, concurrently

## Примечания

Проект носит учебный характер. Код намеренно демонстрирует различные подходы и паттерны - не все решения являются production-ready. В частности:

- **DataDrivenMarkup** -- компонент не реализован (учебная заготовка)
- **LogicInComponents** -- хук `useList` не реализован (учебная заготовка)
- **DataInApplication** -- аутентификация через localStorage, прямое обращение к `root.render()` (антипаттерн, демонстрирующий эволюцию подходов)
- **Testing** -- тесты не написаны (учебная заготовка для практики)

## Скриншоты проектов

### DataDrivenMarkup – Магазин чудес

![](files/Pasted%20image%2020260731080745.png)

### DataInApplication – Личные заметки
![](files/Pasted%20image%2020260731081257.png)

![](files/Pasted%20image%2020260731081540.png)

### LogicInComponents – Список покупок
![](files/Pasted%20image%2020260731082116.png)

### ProjectStructureAndBasePatterns – FoodFinder

![](files/Pasted%20image%2020260731082546.png)

![](files/Pasted%20image%2020260731082607.png)

![](files/Pasted%20image%2020260731082621.png)

### Routing – Music App

![](files/Pasted%20image%2020260731082851.png)

![](files/Pasted%20image%2020260731082939.png)

![](files/Pasted%20image%2020260731082947.png)

![](files/Pasted%20image%2020260731083004.png)


![](files/Pasted%20image%2020260731083252.png)

### Testing – Конструктор пиццы

![](files/Pasted%20image%2020260731083408.png)
