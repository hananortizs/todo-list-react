import React, { useState, useEffect } from "react";
import TodoHeader from "../TodoHeader/TodoHeader.jsx";
import TodoForm from "../TodoForm/TodoForm.jsx";
import TodoList from "../TodoList/TodoList.jsx";
import ThemeToggle from "../ThemeToggle/ThemeToggle.jsx";
import styles from "./TodoApp.module.css";

/**
 * Componente principal da aplicação Todo List
 *
 * @description Gerencia o estado global da aplicação, incluindo CRUD de tarefas e persistência local
 * @returns {JSX.Element} Elemento JSX contendo toda a aplicação de lista de tarefas
 */
const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  /**
   * Carrega as tarefas do localStorage na inicialização
   */
  useEffect(() => {
    const loadTodos = () => {
      try {
        const savedTodos = localStorage.getItem("todos");
        if (savedTodos) {
          const parsedTodos = JSON.parse(savedTodos);
          // Converte as strings de data de volta para objetos Date
          const todosWithDates = parsedTodos.map((todo) => ({
            ...todo,
            createdAt: new Date(todo.createdAt),
          }));
          setTodos(todosWithDates);
        }
      } catch (error) {
        console.error("Erro ao carregar tarefas:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTodos();
  }, []);

  /**
   * Salva as tarefas no localStorage sempre que houver mudanças
   */
  useEffect(() => {
    if (!isLoading) {
      try {
        localStorage.setItem("todos", JSON.stringify(todos));
      } catch (error) {
        console.error("Erro ao salvar tarefas:", error);
      }
    }
  }, [todos, isLoading]);

  /**
   * Adiciona uma nova tarefa à lista
   * @param {string} text - Texto da nova tarefa
   */
  const handleAddTodo = (text) => {
    const newTodo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };

    setTodos((prevTodos) => [newTodo, ...prevTodos]);
  };

  /**
   * Alterna o status de conclusão de uma tarefa
   * @param {string} id - ID da tarefa a ser alterada
   */
  const handleToggleComplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  /**
   * Edita o texto de uma tarefa
   * @param {string} id - ID da tarefa a ser editada
   * @param {string} newText - Novo texto da tarefa
   */
  const handleEditTodo = (id, newText) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  };

  /**
   * Remove uma tarefa da lista
   * @param {string} id - ID da tarefa a ser removida
   */
  const handleDeleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  /**
   * Remove todas as tarefas concluídas
   */
  const handleClearCompleted = () => {
    setTodos((prevTodos) => prevTodos.filter((todo) => !todo.completed));
  };

  /**
   * Renderiza o estado de carregamento
   */
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}>⏳</div>
        <p>Carregando suas tarefas...</p>
      </div>
    );
  }

    return (
    <div className={styles.app}>
      <ThemeToggle />
      <TodoHeader />
      
      <main className={styles.main}>
        <TodoForm onAddTodo={handleAddTodo} />
        
        {todos.length > 0 && (
          <div className={styles.actions}>
            <button
              onClick={handleClearCompleted}
              className={styles.clearButton}
              disabled={!todos.some((todo) => todo.completed)}
            >
              🗑️ Limpar Concluídas
            </button>
          </div>
        )}
        
        <TodoList
          todos={todos}
          onToggleComplete={handleToggleComplete}
          onEdit={handleEditTodo}
          onDelete={handleDeleteTodo}
        />
      </main>
      
      <footer className={styles.footer}>
        <p>&copy; 2025 Minha Lista de Tarefas. Feito com ❤️ e React.</p>
      </footer>
    </div>
  );
};

export default TodoApp;
