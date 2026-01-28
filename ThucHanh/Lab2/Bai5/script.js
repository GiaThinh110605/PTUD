const products = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    name: `Product ${i + 1}`,
    category: i % 2 ? "Phone" : "Laptop",
    price: Math.floor(Math.random() * 1000) + 100
}));

const searchEl = document.getElementById("search");
const catEl = document.getElementById("category");
const sortEl = document.getElementById("sort");
const list = document.getElementById("list");

searchEl.oninput = catEl.onchange = sortEl.onchange = render;

function filterBySearch(data) {
    const q = searchEl.value.toLowerCase();
    return data.filter(p => p.name.toLowerCase().includes(q));
}

function filterByCategory(data) {
    if (catEl.value === "all") return data;
    return data.filter(p => p.category === catEl.value);
}

function sortByPrice(data) {
    return data.sort((a, b) =>
        sortEl.value === "asc" ? a.price - b.price : b.price - a.price
    );
}

function highlight(text) {
    const q = searchEl.value;
    if (!q) return text;
    return text.replace(new RegExp(q, "gi"), m => `<mark>${m}</mark>`);
}

function render() {
    list.innerHTML = "";
    const result = applyFilters(products);

    result.forEach(p => {
        list.innerHTML += `
      <li>
        ${highlight(p.name)} - ${p.category} - $${p.price}
      </li>
    `;
    });
}

function applyFilters(data) {
    let result = [...data];
    result = filterBySearch(result);
    result = filterByCategory(result);
    result = sortByPrice(result);
    return result;
}

render();
