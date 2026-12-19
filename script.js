function openEnvelope() {
    const envelope = document.querySelector(".envelope");
    envelope.classList.toggle("open");
}

// اضافه شدن بخش شخصی‌سازی بر اساس کدهایی که فرستاده بودید
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const recipient = urlParams.get('to'); 
    const customText = urlParams.get('text'); 

    const titleElement = document.querySelector('.letter h2');
    const textElement = document.querySelector('.letter p');

    // دیتابیس کوچک پیام‌ها
    const customMessages = {
        "بابا": "پدر عزیز و ارجمندم؛ حضور شما مایه دلگرمی من است. یلدایتان مبارک ❤️",
        "مامان": "مادر مهربانم؛ گرمای وجود شما محفل‌بخش طولانی‌ترین شب سال است. یلدا مبارک ❤️"
    };

    if (recipient && customMessages[recipient]) {
        if(titleElement) titleElement.textContent = `برای ${recipient} عزیز ❤️`;
        if(textElement) textElement.textContent = customMessages[recipient];
    } else if (customText) {
        if(titleElement) titleElement.textContent = "یک پیام یلدایی برای شما ❤️";
        if(textElement) textElement.textContent = decodeURIComponent(customText);
    }
});
