const API = "https://jsonplaceholder.typicode.com/posts";
const CACHE_KEY = "posts_cache";
const CACHE_TIME = 5 * 60 * 1000; // 5 phút

const list = document.getElementById("list");
const detail = document.getElementById("detail");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");

init();

async function init() {
    setLoading(true);
    try {
        const posts = await getPosts();
        renderList(posts);
    } catch (e) {
        showError("Không tải được dữ liệu");
    } finally {
        setLoading(false);
    }
}

async function getPosts() {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) {
        const { data, time } = JSON.parse(cached);
        if (Date.now() - time < CACHE_TIME) {
            return data;
        }
    }

    const res = await fetch(API);
    if (!res.ok) throw new Error("Fetch failed");
    const data = await res.json();

    sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ data, time: Date.now() })
    );
    return data;
}

function renderList(posts) {
    list.innerHTML = "";
    posts.slice(0, 10).forEach(p => {
        const li = document.createElement("li");
        li.textContent = p.title;
        li.onclick = () => showDetail(p);
        list.appendChild(li);
    });
}

function showDetail(post) {
    detail.innerHTML = `
    <h3>${post.title}</h3>
    <p>${post.body}</p>
  `;
}

function setLoading(isLoading) {
    loadingEl.classList.toggle("hidden", !isLoading);
    errorEl.classList.add("hidden");
}

function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove("hidden");
}
