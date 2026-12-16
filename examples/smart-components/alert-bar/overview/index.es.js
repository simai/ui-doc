// La barra no almacena nada: la página escucha lo que la persona hizo y lo guarda. El registro de ejemplo debajo del marco muestra cada evento; la página aquí solo cancela el enlace, por lo que el ejemplo permanece en la página.
document.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
