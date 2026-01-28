const textArea = document.getElementById("txt");
const p1 = document.getElementById("charCount");
const limit = 200;

const debounce = (ham, giay) => {
    let timeout;
    return function () {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            ham();
        }, giay);
    }
};

// Hàm xử lý logic chính
const handleInput = () => {
    if (textArea.value.length > limit) {
        textArea.value = textArea.value.slice(0, limit);
    }
    const len = textArea.value.length;
    p1.innerText = `Bạn đã nhập ${len}/200 ký tự`;
    p1.classList.toggle('error', len >= limit); // Toggle class cực ngắn gọn
};

// Áp dụng debounce: Chỉ chạy sau khi ngừng gõ 300ms
textArea.addEventListener("input", debounce(handleInput, 300)); 