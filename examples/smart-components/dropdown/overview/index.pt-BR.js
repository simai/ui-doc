// `change` nomeia o item selecionado; o próprio elemento responde o que está selecionado atualmente: `value` é o valor máquina, `triggerText` é a etiqueta exibida no campo. Apenas o evento do dropdown é lido: um ouvinte em um ancestral também escutaria os eventos nativos de campos dentro dele.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `Exibição: ${picker.triggerText} (${picker.value})`
      : 'Exibição não selecionada';
  });
};

initializeViewPicker();
