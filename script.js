const boton = document.getElementById('theme-toggle');

boton.addEventListener('click', () => {
    const claro = document.body.classList.toggle('light-mode');
    boton.textContent = claro ? '🌙 Modo Oscuro' : '☀️ Modo Claro';
});
