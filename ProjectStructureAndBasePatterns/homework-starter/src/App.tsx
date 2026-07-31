import { MainPage } from './components/MainPage/MainPage';
import { Logo } from './components/Logo/Logo';
import { Avatar } from './components/Avatar/Avatar';
import './styles.css';

function App() {
  return (
    <>
      <header>
        <Logo />
        <Avatar />
      </header>

      <main>
        <MainPage />
      </main>

      <footer>
        <p>Privacy Policy</p>
        <p className="corporation">2024 FoodFinder</p>
        <p>Terms Of Service</p>
      </footer>
    </>
  );
}


export default App;
