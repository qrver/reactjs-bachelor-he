import { FormField } from "../FormField";
import { Button } from "../Button";
import "./NoteForm.css";
import root from "../../main"
import React from "react";
import { UserView } from "../UserView";
import { useState } from "react";

export const NoteForm = () => {
  const [formData, setFormData] = useState({
    text: "",
    title: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    e.preventDefault();

    try {
      if (formData.text !== "" && formData.title !== "" && formData.text.length >= 10 && formData.title.length >= 10) {
        const response = await fetch("/api/notes", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
          credentials: 'include',
        });
        if (response.ok) {
          root.render(
            <React.StrictMode>
              <UserView />
            </React.StrictMode>,
          );
        } else {
          console.log();
        }
      }
      else {
        window.alert("Не все поля формы заполнены или кол-во символов меньше 10")
      }
    } catch (error) {
      console.error("Error during create note:", error);
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <FormField label="Заголовок">
        <input type="text" name="title" onChange={handleChange} />
      </FormField>
      <FormField label="Текст">
        <textarea name="text" onChange={handleChange} />
      </FormField>
      <Button type="submit">Сохранить</Button>
    </form>
  );
};
