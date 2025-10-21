// script.js

document.addEventListener('DOMContentLoaded', () => {
    const modeToggle = document.getElementById('mode-toggle');
    const body = document.body;
    
    // Verifica a preferência do usuário ou o que foi salvo no localStorage
    const savedMode = localStorage.getItem('theme') || 'dark';

    if (savedMode === 'light') {
        enableLightMode();
    } else {
        // Por padrão, mantemos o dark mode
        // Caso a preferência seja dark, não faz nada (o CSS já é dark-mode por padrão)
    }

    modeToggle.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            disableLightMode();
        } else {
            enableLightMode();
        }
    });

    function enableLightMode() {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light');
        // Mudar ícone para a lua (para voltar para dark mode)
        modeToggle.innerHTML = '<i class="fas fa-moon"></i>'; 
    }

    function disableLightMode() {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
        // Mudar ícone para o sol (para voltar para light mode)
        modeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});