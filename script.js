function openEnvelope() {
    const envelope = document.querySelector(".envelope");
    envelope.classList.toggle("open");
}

window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const recipient = urlParams.get('to'); 
    const customText = urlParams.get('text'); 

    const titleElement = document.querySelector('.letter h2');
    const textElement = document.querySelector('.letter p');

    // لیست افراد ثابت با پیام‌های مشخص
    const customMessages = {
        "بابا": "پدر عزیز و ارجمندم؛ حضور شما مایه دلگرمی من است. یلدایتان مبارک ❤️",
        "مامان": "مادر مهربانم؛ گرمای وجود شما محفل‌بخش طولانی‌ترین شب سال است. یلدا مبارک ❤️"
    };

    // اگر اسم خاصی مثل بابا یا مامان بود
    if (recipient && customMessages[recipient]) {
        if(titleElement) titleElement.textContent = `برای ${recipient} عزیز ❤️`;
        if(textElement) textElement.textContent = customMessages[recipient];
    } 
    // اگر متن دلخواهی (text) در لینک بود
    else if (customText) {
        if(titleElement) titleElement.textContent = "یک پیام یلدایی برای شما ❤️";
        if(textElement) textElement.textContent = decodeURIComponent(customText);
    }
});
