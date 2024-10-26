import "./App.css";
import { AuthForm } from "./components/AuthForm";
import { UserView } from "./components/UserView";

const isAuth = localStorage.getItem('isAuth')

function App() {
  return (
    <div className="app">
      {isAuth ? <UserView /> : <AuthForm />}
    </div>
  );
}

export default App;
