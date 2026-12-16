const result = document.querySelector('#breadcrumbs-hidden');

// Das Auslassungszeichen nennt die ausgeblendeten Ebenen. Anschließend wird der Pfad aufgeklappt.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `Ausgeblendete Ebenen: ${hidden.join(', ')}`;
});
