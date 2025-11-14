// Функция для скрытия блока "Сейчас эту вакансию смотрят" и "Сейчас смотрят"
function hideVacancyViewers() {
    const textsToHide = ['Сейчас эту вакансию смотрят', 'Сейчас смотрят'];
    const allParagraphs = document.querySelectorAll('p');
    
    allParagraphs.forEach(paragraph => {
        const text = paragraph.textContent;
        if (textsToHide.some(searchText => text.includes(searchText))) {
            paragraph.style.display = 'none';
        }
    });
}

// Функция для управления видимостью параграфов
function applyParagraphVisibility(isHidden) {
    const paragraphClass = 'magritte-text___pbpft_4-3-1 magritte-text_style-secondary___1IU11_4-3-1 magritte-text_typography-label-3-regular___Nhtlp_4-3-1';
    const paragraphs = document.querySelectorAll(`.${paragraphClass.split(' ').join('.')}`);
    
    paragraphs.forEach(paragraph => {
        paragraph.style.display = isHidden ? 'none' : '';
    });
}

// Основная функция инициализации
function initializeExtension() {
    // Скрываем блок с просмотрами вакансии
    hideVacancyViewers();
    
    // Применяем настройки для обычных параграфов
    chrome.storage.sync.get(['paragraphHidden'], function(result) {
        const isHidden = result.paragraphHidden !== false;
        if (!isHidden) {
            applyParagraphVisibility(false);
        }
    });
}

// Запускаем СРАЗУ при загрузке скрипта (не ждем DOMContentLoaded)
hideVacancyViewers();

// Также запускаем когда DOM готов
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeExtension);
} else {
    initializeExtension();
}

// Обработчик сообщений от popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === 'toggleParagraph') {
        applyParagraphVisibility(request.hidden);
    }
});

// Наблюдатель для изменения динамического контента (я так понимаю это для Single Page Application динамичных больше. Можно и убрать?)
const observer = new MutationObserver(function(mutations) {
    let shouldCheck = false;
    
    mutations.forEach(function(mutation) {
        if (mutation.addedNodes.length > 0) {
            shouldCheck = true;
        }
    });
    
    if (shouldCheck) {
        hideVacancyViewers();
    }
});

// Начинаем наблюдение сразу
observer.observe(document.body, {
    childList: true,
    subtree: true
});
