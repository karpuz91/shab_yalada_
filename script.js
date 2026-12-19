// دیتابیس کوچک از نام‌ها و پیام‌های مختص هر فرد
const customMessages = {
    "بابا": "پدر عزیز و ارجمندم؛ حضور شما مایه دلگرمی و چراغ راه من در تمام مراحل زندگی است. یلدایتان مبارک و سایه‌تان مستدام ❤️",
    "مامان": "مادر مهربان و دلسوزم؛ گرمای وجود شما محفل‌بخش طولانی‌ترین شب سال است. روزگار به کام و دلتان شاد باد ❤️",
    "دوست": "رفیق عزیز و همراه روزهای خوب؛ ممنون که هستی و لحظات را با هم می‌سازیم. یلدات کلی مبارک 🍉"
};

function openEnvelope() {
    const envelope = document.querySelector('.envelope');
    envelope.classList.toggle('open');
}

// خواندن نام از URL (مثلاً: yoursite.com/?to=بابا)
window.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const recipient = urlParams.get('to'); // مقدار پارامتر تو
    const customText = urlParams.get('text'); // یا متن دلخواه دستی

    const titleElement = document.querySelector('.letter h2');
    const textElement = document.querySelector('.letter p');

    if (recipient && customMessages[recipient]) {
        titleElement.textContent = `برای ${recipient} عزیز ❤️`;
        textElement.textContent = customMessages[recipient];
    } else if (customText) {
        // اگر متن دلخواهی مستقیماً در لینک فرستاده شده بود
        titleElement.textContent = "یک پیام یلدایی برای شما ❤️";
        textElement.textContent = decodeURIComponent(customText);
    }
});
