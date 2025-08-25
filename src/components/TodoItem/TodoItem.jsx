import React, { useState } from "react";
import styles from "./TodoItem.module.css";

/**
 * Componente que representa um item individual da lista de tarefas
 *
 * @description Renderiza uma tarefa com opções para marcar como concluída, editar e deletar
 * @param {Object} todo - Objeto contendo os dados da tarefa
 * @param {string} todo.id - Identificador único da tarefa
 * @param {string} todo.text - Texto da tarefa
 * @param {boolean} todo.completed - Status de conclusão da tarefa
 * @param {Date} todo.createdAt - Data de criação da tarefa
 * @param {Function} onToggleComplete - Função para alternar status de conclusão
 * @param {Function} onEdit - Função para editar a tarefa
 * @param {Function} onDelete - Função para deletar a tarefa
 * @returns {JSX.Element} Elemento JSX contendo o item da tarefa
 */
const TodoItem = ({ todo, onToggleComplete, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  /**
   * Inicia o modo de edição
   */
  const handleEdit = () => {
    setIsEditing(true);
    setEditText(todo.text);
  };

  /**
   * Salva as alterações da edição
   */
  const handleSave = () => {
    if (editText.trim() && editText !== todo.text) {
      onEdit(todo.id, editText.trim());
    }
    setIsEditing(false);
  };

  /**
   * Cancela a edição
   */
  const handleCancel = () => {
    setIsEditing(false);
    setEditText(todo.text);
  };

  /**
   * Manipula a tecla Enter para salvar
   * @param {KeyboardEvent} e - Evento de tecla
   */
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    } else if (e.key === "Escape") {
      handleCancel();
    }
  };

  /**
   * Formata a data de criação
   * @param {Date} date - Data a ser formatada
   * @returns {string} Data formatada
   */
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div
      className={`${styles.todoItem} ${todo.completed ? styles.completed : ""}`}
    >
      <div className={styles.todoContent}>
        <div className={styles.todoHeader}>
          <button
            onClick={() => onToggleComplete(todo.id)}
            className={`${styles.checkbox} ${
              todo.completed ? styles.checked : ""
            }`}
            aria-label={
              todo.completed
                ? "Desmarcar como concluída"
                : "Marcar como concluída"
            }
          >
            {todo.completed && <span className={styles.checkmark}>✓</span>}
          </button>

          <div className={styles.todoInfo}>
            {isEditing ? (
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyDown={handleKeyPress}
                className={styles.editInput}
                autoFocus
                maxLength={100}
              />
            ) : (
              <span
                className={`${styles.todoText} ${
                  todo.completed ? styles.completedText : ""
                }`}
              >
                {todo.text}
              </span>
            )}
            <span className={styles.todoDate}>
              Criada em: {formatDate(todo.createdAt)}
            </span>
          </div>
        </div>

        <div className={styles.todoActions}>
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className={`${styles.actionButton} ${styles.saveButton}`}
                aria-label="Salvar alterações"
              >
                💾
              </button>
              <button
                onClick={handleCancel}
                className={`${styles.actionButton} ${styles.cancelButton}`}
                aria-label="Cancelar edição"
              >
                ❌
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleEdit}
                className={`${styles.actionButton} ${styles.editButton}`}
                aria-label="Editar tarefa"
                disabled={todo.completed}
              >
                ✏️
              </button>
              <button
                onClick={() => onDelete(todo.id)}
                className={`${styles.actionButton} ${styles.deleteButton}`}
                aria-label="Deletar tarefa"
              >
                🗑️
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
