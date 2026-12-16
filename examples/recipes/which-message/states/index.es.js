document.querySelector('#many').addEventListener('click', () => {
  ['Correo enviado', 'Correo enviado', 'Contacto añadido', 'Archivo cargado', 'Plantilla guardada']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
