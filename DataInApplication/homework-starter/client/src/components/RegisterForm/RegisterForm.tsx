import { useState } from "react";
import { FormField } from "../FormField";
import { Button } from "../Button";
import "./RegisterForm.css";
import { z } from "zod";

// Определяем схему валидации для формы регистрации
const schema = z.object({
  username: z.string().min(3, "Имя должно содержать минимум 3 символа"),
  email: z.string().email("Некорректный email"),
  password: z.string().min(6, "Пароль должен содержать минимум 6 символов"),
});

// Определяем тип данных формы на основе схемы
type FormData = z.infer<typeof schema>;

export const RegisterForm = () => {
  // Инициализируем состояние для данных формы и ошибок
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  // Обработчик изменения полей формы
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
      // Отправляем запрос на регистрацию
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        console.log("Registration successful!");
      } else {
        console.error("Registration failed!");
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
        console.error("Error during registration:", error);
        window.alert("Произошла ошибка при регистрации");
      }
    }
  };

  // Рендерим форму регистрации
  return (
    <form className="register-form" onSubmit={handleSubmit}>
      <FormField label="Имя" errorMessage={errors.username}>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
      </FormField>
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
      <Button type="submit">Зарегистрироваться</Button>
    </form>
  );
};