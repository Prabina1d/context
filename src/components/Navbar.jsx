import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <nav className={`navbar ${theme}`}>
      <h2>My Website</h2>

      <div>
        <span>Theme: {theme}</span>

        <button onClick={toggleTheme}>
          Change Theme
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
