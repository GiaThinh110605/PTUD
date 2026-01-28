const API = "https://jsonplaceholder.typicode.com/posts";
const LIMIT = 10;

let page = 1;
let isLoading = false;
let hasMore = true;

const list = document.getElementById("list");
const loadingEl = document.getElementById("loading");
const topBtn = document.getElementById("topBtn");

loadMore();

window.addEventListener("scroll", throttle(onScroll, 200));

async function loadMore() {
    if (isLoading || !hasMore) return;
    isLoading = true;
    loadingEl.classList.remove("hidden");

    const res = await fetch(`${API}?_page=${page}&_limit=${LIMIT}`);
    const data = await res.json();

    if (data.length === 0) hasMore = false;

    data.forEach(p => {
        const li = document.createElement("li");
        li.textContent = p.title;
        list.appendChild(li);
    });

    page++;
    isLoading = false;
    loadingEl.classList.add("hidden");
}

function onScroll() {
    const nearBottom =
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 200;

    if (nearBottom) loadMore();

    topBtn.style.display = window.scrollY > 400 ? "block" : "none";
}

function backToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function throttle(fn, delay) {
    let last = 0;
    return () => {
        const now = Date.now();
        if (now - last >= delay) {
            last = now;
            fn();
        }
    };
}
