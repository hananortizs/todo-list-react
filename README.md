# 📝 Minha Lista de Tarefas

Uma aplicação moderna e responsiva de lista de tarefas construída com React, Vite e CSS Modules.

## ✨ Funcionalidades

- ✅ **Adicionar tarefas** - Crie novas tarefas facilmente
- ✅ **Marcar como concluída** - Clique no checkbox para marcar tarefas como concluídas
- ✅ **Editar tarefas** - Clique no ícone de edição para modificar o texto
- ✅ **Deletar tarefas** - Remova tarefas individuais ou todas as concluídas
- ✅ **Filtrar tarefas** - Visualize todas, apenas ativas ou apenas concluídas
- ✅ **Ordenar tarefas** - Ordene por data de criação ou texto
- ✅ **Estatísticas** - Acompanhe seu progresso com métricas em tempo real
- ✅ **Persistência local** - Suas tarefas são salvas automaticamente no navegador
- ✅ **Interface responsiva** - Funciona perfeitamente em desktop, tablet e mobile
- ✅ **Design moderno** - Interface elegante com gradientes e animações suaves

## 🚀 Tecnologias Utilizadas

- **React 18** - Biblioteca para construção de interfaces
- **Vite** - Build tool rápido e moderno
- **CSS Modules** - Estilos modulares e escopados
- **JavaScript ES6+** - Recursos modernos da linguagem
- **LocalStorage** - Persistência de dados no navegador

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   ├── TodoApp/           # Componente principal
│   │   ├── TodoApp.jsx
│   │   ├── TodoApp.module.css
│   │   └── index.js
│   ├── TodoHeader/        # Cabeçalho da aplicação
│   │   ├── TodoHeader.jsx
│   │   ├── TodoHeader.module.css
│   │   └── index.js
│   ├── TodoForm/          # Formulário de adição
│   │   ├── TodoForm.jsx
│   │   ├── TodoForm.module.css
│   │   └── index.js
│   ├── TodoList/          # Lista de tarefas
│   │   ├── TodoList.jsx
│   │   ├── TodoList.module.css
│   │   └── index.js
│   └── TodoItem/          # Item individual da tarefa
│       ├── TodoItem.jsx
│       ├── TodoItem.module.css
│       └── index.js
├── App.jsx                # Componente raiz
├── App.css                # Estilos globais
├── index.css              # Estilos base
└── main.jsx               # Ponto de entrada
```

## 🎯 Como Usar

### Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd todo-list
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o projeto:

```bash
npm run dev
```

4. Abra seu navegador em `http://localhost:5173`

### Uso da Aplicação

1. **Adicionar Tarefa**: Digite o texto no campo de entrada e pressione Enter ou clique em "Adicionar"
2. **Marcar como Concluída**: Clique no círculo ao lado da tarefa
3. **Editar Tarefa**: Clique no ícone de lápis (✏️) e digite o novo texto
4. **Deletar Tarefa**: Clique no ícone de lixeira (🗑️)
5. **Filtrar Tarefas**: Use o dropdown "Filtrar" para ver diferentes tipos de tarefas
6. **Ordenar Tarefas**: Use o dropdown "Ordenar por" para alterar a ordem
7. **Limpar Concluídas**: Clique no botão "Limpar Concluídas" para remover todas as tarefas finalizadas

## 🎨 Características do Design

- **Gradientes modernos** - Cores vibrantes e atrativas
- **Sombras suaves** - Profundidade visual elegante
- **Animações fluidas** - Transições suaves e responsivas
- **Ícones emoji** - Interface amigável e intuitiva
- **Layout responsivo** - Adapta-se perfeitamente a qualquer dispositivo
- **Tipografia clara** - Texto legível e hierarquia visual bem definida

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona perfeitamente em:

- **Desktop** (1200px+)
- **Tablet** (768px - 1199px)
- **Mobile** (320px - 767px)

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Cria a versão de produção
- `npm run preview` - Visualiza a versão de produção localmente
- `npm run lint` - Executa o linter para verificar o código

## 📊 Funcionalidades Técnicas

- **Estado local** gerenciado com React Hooks
- **Persistência automática** no localStorage
- **Validação de entrada** para evitar tarefas vazias
- **Tratamento de erros** com fallbacks graciosos
- **Performance otimizada** com useMemo para cálculos pesados
- **Acessibilidade** com labels ARIA e navegação por teclado

## 🌟 Recursos Avançados

- **Contador de caracteres** em tempo real
- **Estados de carregamento** com spinners animados
- **Feedback visual** para todas as ações do usuário
- **Formatação de data** localizada para português brasileiro
- **Limpeza automática** de tarefas concluídas

## 🤝 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Reportar bugs
2. Sugerir novas funcionalidades
3. Enviar pull requests
4. Melhorar a documentação

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando React + Vite

---

**Divirta-se organizando suas tarefas! 🎉**
