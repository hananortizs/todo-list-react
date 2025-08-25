import React, { useState } from "react";
import styles from "./TodoForm.module.css";

/**
 * Componente de formulário para adicionar novas tarefas
 *
 * @description Permite ao usuário inserir e submeter novas tarefas para a lista
 * @param {Function} onAddTodo - Função callback para adicionar nova tarefa
 * @returns {JSX.Element} Elemento JSX contendo o formulário de entrada de tarefas
 */
const TodoForm = ({ onAddTodo }) => {
  const [todoText, setTodoText] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Manipula o envio do formulário
   * @param {Event} e - Evento de submit do formulário
   */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!todoText.trim()) {
      return;
    }

    setIsSubmitting(true);

    // Simula um pequeno delay para melhor UX
    setTimeout(() => {
      onAddTodo(todoText.trim());
      setTodoText("");
      setIsSubmitting(false);
    }, 300);
  };

  /**
   * Manipula mudanças no campo de texto
   * @param {Event} e - Evento de mudança do input
   */
  const handleInputChange = (e) => {
    setTodoText(e.target.value);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputGroup}>
        <input
          type="text"
          value={todoText}
          onChange={handleInputChange}
          placeholder="Digite sua nova tarefa..."
          className={styles.input}
          disabled={isSubmitting}
          maxLength={100}
        />
        <button
          type="submit"
          className={`${styles.button} ${isSubmitting ? styles.disabled : ""}`}
          disabled={isSubmitting || !todoText.trim()}
        >
          {isSubmitting ? (
            <span className={styles.spinner}>⏳</span>
          ) : (
            <span className={styles.buttonText}>Adicionar</span>
          )}
        </button>
      </div>
      <div className={styles.characterCount}>
        {todoText.length}/100 caracteres
      </div>
    </form>
  );
};

export default TodoForm;
