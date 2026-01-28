const data = [
    "Hôm nay thịnh đẹp trai",
    "Thịnh đẹp trai nhất thế giới",
    "Hello world"
]

let duLieu = [...data];
shuffle(duLieu);
let index = 0;

function shuffle(duLieu) {
    for (let i = duLieu.length - 1; i > 0; i--) {
        [duLieu[i], duLieu[Math.floor(Math.random() * (i + 1))]] = [duLieu[Math.floor(Math.random() * (i + 1))], duLieu[i]];
    }
}

function randomQuote() {
    if (index >= duLieu.length) {
        shuffle(duLieu);
        index = 0;
    }
    const quote = duLieu[index++];
    document.getElementById("quote").innerText = quote;

    const seen = JSON.parse(localStorage.getItem("quotes")) || [];
    seen.push(quote);
    localStorage.setItem("quotes", JSON.stringify(seen));
}