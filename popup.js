document.addEventListener('DOMContentLoaded', function() {
  const toggleSwitch = document.getElementById('toggleSwitch');
  const statusLabel = document.getElementById('statusLabel');

  // Загружаем сохраненное состояние при открытии popup
  chrome.storage.sync.get(['paragraphHidden'], function(result) {
    // По умолчанию параграфы скрыты (true)
    const isHidden = result.paragraphHidden !== false;
    
    toggleSwitch.checked = isHidden;
    statusLabel.textContent = isHidden ? 'Включен' : 'Выключен';
  });

  // Обработчик изменения состояния слайдера
  toggleSwitch.addEventListener('change', function() {
    const isHidden = this.checked;
    
    // Сохраняем состояние в storage
    chrome.storage.sync.set({ paragraphHidden: isHidden });

    // Обновляем текст статуса
    statusLabel.textContent = isHidden ? 'Включен' : 'Выключен';

    // Отправляем сообщение на активную страницу для применения изменений
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'toggleParagraph',
          hidden: isHidden
        });
      }
    });
  });
});