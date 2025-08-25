import React from "react";
import styles from "./TodoHeader.module.css";

/**
 * Componente de cabeçalho da aplicação Todo List
 *
 * @description Renderiza o título principal da aplicação com estilização responsiva
 * @returns {JSX.Element} Elemento JSX contendo o cabeçalho da aplicação
 */
const TodoHeader = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          <span className={styles.icon}>📝</span>
          Minha Lista de Tarefas
        </h1>
        <p className={styles.subtitle}>
          Organize suas atividades de forma simples e eficiente
        </p>
      </div>
    </header>
  );
};

export default TodoHeader;
