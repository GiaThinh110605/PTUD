const data = [
    "Học hôm nay, dẫn đầu ngày mai",
    "Không thử thì không biết",
    "Kiên trì tạo nên khác biệt",
    "Thất bại là dữ liệu",
    "Code ít nhưng chất",
    "Sai thì sửa, đừng bỏ",
    "Tư duy quan trọng hơn công cụ",
    "Học chậm còn hơn không học",
    "Debug là một kỹ năng",
    "Logic trước, code sau",
    "Cứ viết đi, đừng sợ sai", // 11
    "Đừng so sánh mình với ai khác", // 12
    "Mỗi dòng code là một viên gạch", // 13
    "Giải pháp nằm trong đầu, không phải bàn phím", // 14
    "Đừng làm lại cái bánh xe bò", // 15
    "Code sạch là code dễ bảo trì", // 16
    "Học cách đặt câu hỏi đúng", // 17
    "Sáng tạo bắt đầu từ sự tò mò", // 18
    "Tập trung vào giá trị thực tế", // 19
    "Kỷ luật hơn sự hứng thú", // 20
    "Viết cho người khác hiểu", // 21
    "Tự học là kỹ năng tối thượng", // 22
    "Lỗi không đáng sợ, lười mới đáng sợ", // 23
    "Dành thời gian cho những thứ cơ bản", // 24
    "Biến phức tạp thành đơn giản", // 25
    "Thành công không đến sau một đêm", // 26
    "Mỗi ngày 1% tốt hơn hôm qua", // 27
    "Lập trình là nghệ thuật giải quyết vấn đề", // 28
    "Hãy luôn giữ tâm thế người mới học", // 29
    "Kiến thức là sức mạnh thực sự" // 30
];

let quotes = [...data];
shuffle(quotes);
let index = 0;

// Fisher–Yates Shuffle
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

function randomQuote() {
    if (index >= quotes.length) {
        shuffle(quotes);
        index = 0;
    }

    const quote = quotes[index++];
    document.getElementById("quote").innerText = quote;

    const seen = JSON.parse(localStorage.getItem("seenQuotes")) || [];
    seen.push(quote);
    localStorage.setItem("seenQuotes", JSON.stringify(seen));
}
