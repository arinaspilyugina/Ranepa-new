function calculatePrice() {
    const name = document.getElementById('productName').value;
    const art = document.getElementById('article').value;
    const buyPrice = parseFloat(document.getElementById('buyPrice').value) || 0;
    const markupPercent = parseFloat(document.getElementById('markup').value) || 0;
    const vatPercent = parseFloat(document.getElementById('vat').value) || 0;

    const markupSum = buyPrice * (markupPercent / 100);
    const priceBeforeVat = buyPrice + markupSum;
    const vatSum = priceBeforeVat * (vatPercent / 100);
    const finalPrice = priceBeforeVat + vatSum;
    const margin = finalPrice > 0 ? (markupSum / finalPrice) * 100 : 0;

    document.getElementById('resMarkup').innerText = markupSum.toFixed(2) + ' руб.';
    document.getElementById('resVat').innerText = vatSum.toFixed(2) + ' руб.';
    document.getElementById('resTotal').innerText = finalPrice.toFixed(2) + ' руб.';
    document.getElementById('resMargin').innerText = margin.toFixed(2) + ' %';

    // Обновление данных на ценнике
    document.getElementById('tagTitle').innerText = name;
    document.getElementById('tagPrice').innerText = finalPrice.toFixed(2) + ' ₽';
    document.getElementById('tagArt').innerText = 'Арт: ' + art;

    // Автоматическая подстановка текущей даты
    const today = new Date();
    const formattedDate = today.toLocaleDateString('ru-RU');
    document.getElementById('tagDate').innerText = 'Дата: ' + formattedDate;
}
