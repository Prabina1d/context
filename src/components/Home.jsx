import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Home = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <main className={`home ${theme}`}>
      <h1>Welcome to My Website</h1>

      <p>
        Current theme is: <strong>{theme}</strong>
      </p>

      <p>
        This component is getting the theme directly
        from Context API.
      </p>
    </main>
  );
};

export default Home;
