import React, { useState, useMemo } from "react";
import TodoItem from "../TodoItem/TodoItem.jsx";
import styles from "./TodoList.module.css";

/**
 * Componente que renderiza a lista de tarefas com funcionalidades de filtro e ordenação
 *
 * @description Exibe todas as tarefas com opções para filtrar por status e ordenar por data
 * @param {Array} todos - Array de tarefas a serem exibidas
 * @param {Function} onToggleComplete - Função para alternar status de conclusão
 * @param {Function} onEdit - Função para editar uma tarefa
 * @param {Function} onDelete - Função para deletar uma tarefa
 * @returns {JSX.Element} Elemento JSX contendo a lista de tarefas com controles
 */
const TodoList = ({ todos, onToggleComplete, onEdit, onDelete }) => {
  const [filter, setFilter] = useState("all"); // 'all', 'active', 'completed'
  const [sortBy, setSortBy] = useState("createdAt"); // 'createdAt', 'text'

  /**
   * Filtra as tarefas baseado no status selecionado
   */
  const filteredTodos = useMemo(() => {
    switch (filter) {
      case "active":
        return todos.filter((todo) => !todo.completed);
      case "completed":
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  }, [todos, filter]);

  /**
   * Ordena as tarefas baseado no critério selecionado
   */
  const sortedTodos = useMemo(() => {
    const sorted = [...filteredTodos];

    switch (sortBy) {
      case "text":
        return sorted.sort((a, b) => a.text.localeCompare(b.text));
      case "createdAt":
      default:
        return sorted.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
    }
  }, [filteredTodos, sortBy]);

  /**
   * Calcula estatísticas das tarefas
   */
  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((todo) => todo.completed).length;
    const active = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, active, percentage };
  }, [todos]);

  /**
   * Renderiza mensagem quando não há tarefas
   */
  const renderEmptyState = () => {
    if (todos.length === 0) {
      return (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>📝</div>
          <h3>Nenhuma tarefa ainda!</h3>
          <p>Comece adicionando sua primeira tarefa acima.</p>
        </div>
      );
    }

    if (filteredTodos.length === 0) {
      return (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}>🔍</div>
          <h3>Nenhuma tarefa encontrada</h3>
          <p>Não há tarefas com o filtro selecionado.</p>
        </div>
      );
    }

    return null;
  };

  return (
    <div className={styles.todoListContainer}>
      {/* Estatísticas */}
      {todos.length > 0 && (
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{stats.total}</span>
            <span className={styles.statLabel}>Total</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{stats.active}</span>
            <span className={styles.statLabel}>Ativas</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{stats.completed}</span>
            <span className={styles.statLabel}>Concluídas</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>{stats.percentage}%</span>
            <span className={styles.statLabel}>Progresso</span>
          </div>
        </div>
      )}

      {/* Controles de filtro e ordenação */}
      {todos.length > 0 && (
        <div className={styles.controls}>
          <div className={styles.filterGroup}>
            <label htmlFor="filter" className={styles.controlLabel}>
              Filtrar:
            </label>
            <select
              id="filter"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className={styles.select}
            >
              <option value="all">Todas</option>
              <option value="active">Ativas</option>
              <option value="completed">Concluídas</option>
            </select>
          </div>

          <div className={styles.sortGroup}>
            <label htmlFor="sort" className={styles.controlLabel}>
              Ordenar por:
            </label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className={styles.select}
            >
              <option value="createdAt">Data de criação</option>
              <option value="text">Texto</option>
            </select>
          </div>
        </div>
      )}

      {/* Lista de tarefas */}
      <div className={styles.todoList}>
        {renderEmptyState()}

        {sortedTodos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggleComplete={onToggleComplete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default TodoList;
