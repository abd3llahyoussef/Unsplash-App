import ThemeToggle from "./components/ThemeToggle";
import SearchForm from "./components/SearchForm";
import Gallery from "./components/Gallery";
import {useAppContext} from './Context';
const App = () => {
  const { isThemeToggled } = useAppContext();
  return (
  <main className={isThemeToggled ? "mainApp dark-mode" : "mainApp"}>
    <ThemeToggle/>
    <SearchForm/>
    <Gallery/>
  </main>
  );
};
export default App;
