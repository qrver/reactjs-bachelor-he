import { Button } from "../Button";
import "./LogoutButton.css";
import root from "../../main";
import React from "react";
import { } from "../UserView";
import { AuthForm } from "../AuthForm";

export const LogoutButton = () => {
  const handleLogout = async () => {
    try {
      const response = await fetch("/api/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: 'include',
      });
      if (response.ok) {
        localStorage.removeItem('isAuth')
        root.render(
          <React.StrictMode>
            <AuthForm />
          </React.StrictMode>,
        );
        console.log("Logout successful!");
      } else {
        console.error("Logout failed!");
      }
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <div className="logout-button">
      <Button kind="secondary" onClick={handleLogout}>
        Выйти
      </Button>
    </div>
  );
};
