import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * Contexto para gerenciar o tema da aplicação
 * 
 * @description Fornece funcionalidades para alternar entre tema claro e escuro
 * @returns {Object} Contexto com tema atual e função para alternar
 */
const ThemeContext = createContext();

/**
 * Hook personalizado para usar o contexto de tema
 * 
 * @description Facilita o acesso ao contexto de tema em componentes
 * @returns {Object} Contexto com tema atual e função para alternar
 * @throws {Error} Se usado fora do ThemeProvider
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme deve ser usado dentro de um ThemeProvider');
  }
  return context;
};

/**
 * Provedor do contexto de tema
 * 
 * @description Envolve a aplicação para fornecer funcionalidades de tema
 * @param {Object} props - Propriedades do componente
 * @param {React.ReactNode} props.children - Componentes filhos
 * @returns {JSX.Element} Provedor do contexto
 */
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Verifica se há preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Verifica preferência do sistema
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  /**
   * Alterna entre tema claro e escuro
   */
  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  /**
   * Define o tema diretamente
   * @param {boolean} darkMode - Se deve usar tema escuro
   */
  const setTheme = (darkMode) => {
    setIsDarkMode(darkMode);
  };

  // Salva a preferência no localStorage
  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    
    // Aplica o tema ao documento
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark');
      document.body.classList.add('dark-theme');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  // Escuta mudanças na preferência do sistema
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e) => {
      // Só muda automaticamente se não houver preferência salva
      if (!localStorage.getItem('theme')) {
        setIsDarkMode(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const value = {
    isDarkMode,
    toggleTheme,
    setTheme,
    theme: isDarkMode ? 'dark' : 'light'
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeContext;
