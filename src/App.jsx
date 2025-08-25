import React from "react";
import TodoApp from "./components/TodoApp/TodoApp.jsx";
import { ThemeProvider } from "./contexts/ThemeContext";
import "./App.css";

/**
 * Componente raiz da aplicação
 *
 * @description Renderiza o componente principal TodoApp
 * @returns {JSX.Element} Elemento JSX contendo a aplicação Todo List
 */
function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <TodoApp />
      </div>
    </ThemeProvider>
  );
}

export default App;
