import React from "react";
import { useState } from "react";
import { FormField } from "../FormField";
import { Button } from "../Button";
import "./LoginForm.css";
import { UserView } from "../UserView";
import root from "../../main.tsx"
import { z } from "zod";

// Глобальная переменная для отслеживания состояния авторизации
export let isAuth = false;

// Определяем схему валидации для формы логина с помощью Zod
const schema = z.object({
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Пароль должен содержать минимум 6 символов"),
});

// Определяем тип данных формы на основе схемы
type FormData = z.infer<typeof schema>;

// Компонент формы логина
export const LoginForm = () => {
  // Состояние для хранения данных формы
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: ""
  });
  // Состояние для хранения ошибок валидации
  const [errors, setErrors] = useState<Partial<FormData>>({});

  // Обработчик изменения полей ввода
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Сбрасываем ошибку для измененного поля
    setErrors({
      ...errors,
      [name]: "",
    });
  };

  // Обработчик отправки формы
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      // Валидируем данные формы
      schema.parse(formData);
      // Отправляем запрос на сервер для авторизации
      const response = await fetch("/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
        credentials: 'include',
      });
      if (response.ok) {
        // Если авторизация успешна, сохраняем состояние и рендерим компонент UserView
        localStorage.setItem('isAuth', 'true')
        root.render(
          <React.StrictMode>
            <UserView />
          </React.StrictMode>,
        );
      } else {
        // Если авторизация не удалась, показываем сообщение об ошибке
        isAuth = false
        window.alert("Неправильный логин или пароль")
      }
    } catch (error) {
      // Обрабатываем ошибки валидации
      if (error instanceof z.ZodError) {
        const newErrors: Partial<FormData> = {};
        error.errors.forEach((err) => {
          if (typeof err.path[0] === 'string') {
            newErrors[err.path[0] as keyof FormData] = err.message;
          }
        });
        setErrors(newErrors);
      } else {
        // Обрабатываем другие ошибки
        console.error("Error during login:", error);
        window.alert("Произошла ошибка при входе");
      }
    }
  };

  // Рендерим форму логина
  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <FormField label="Email" errorMessage={errors.email}>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </FormField>
      <FormField label="Пароль" errorMessage={errors.password}>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
      </FormField>
      <Button type="submit">Войти</Button>
    </form>
  );
};