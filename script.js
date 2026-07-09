// Seleciona o botão de alternar tema
const themeToggleBtn = document.getElementById('theme-toggle');

// Adiciona um evento de clique ao botão
themeToggleBtn.addEventListener('click', () => {
    // Verifica qual é o tema atual do body
    const currentTheme = document.body.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        // Se estiver escuro, muda para o claro
        document.body.removeAttribute('data-theme');
    } else {
        // Se estiver claro, define o atributo para escuro
        document.body.setAttribute('data-theme', 'dark');
    }
});