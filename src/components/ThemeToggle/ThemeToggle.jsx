import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import styles from './ThemeToggle.module.css';

/**
 * Componente para alternar entre tema claro e escuro
 * 
 * @description Botão que permite ao usuário alternar entre os temas disponíveis
 * @returns {JSX.Element} Elemento JSX contendo o botão de alternar tema
 */
const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={styles.themeToggle}
      aria-label={isDarkMode ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
      title={isDarkMode ? 'Mudar para tema claro' : 'Mudar para tema escuro'}
    >
      <div className={styles.iconContainer}>
        {isDarkMode ? (
          <span className={styles.sunIcon} role="img" aria-label="Sol">☀️</span>
        ) : (
          <span className={styles.moonIcon} role="img" aria-label="Lua">🌙</span>
        )}
      </div>
      <span className={styles.tooltip}>
        {isDarkMode ? 'Tema claro' : 'Tema escuro'}
      </span>
    </button>
  );
};

export default ThemeToggle;
