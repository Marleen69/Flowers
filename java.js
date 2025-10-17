const API = "https://67d824499d5e3a10152d94d1.mockapi.io/Nurzada/dsert";

// Загружаем товары
async function getFlowers() {
  try {
    const res = await fetch(API);
    const data = await res.json();
    renderFlowers(data);
  } catch (err) {
    console.error("Ошибка загрузки:", err);
  }
}

// Добавляем новый товар
async function createFlower() {
  const name = document.getElementById("name").value.trim();
  const price = document.getElementById("price").value.trim();
  const image = document.getElementById("image").value.trim();

  if (!name || !price || !image) {
    alert(" Заполни все поля!");
    return;
  }

  const newFlower = {
    name,
    price: price + " сом",
    image
  };

  try {
    const res = await fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newFlower)
    });

    if (res.ok) {
      alert("✅ Цветок добавлен!");
      document.getElementById("name").value = "";
      document.getElementById("price").value = "";
      document.getElementById("image").value = "";
      getFlowers();
    }
  } catch (err) {
    console.error("Ошибка при добавлении:", err);
  }
}

// Удаляем товар
async function deleteFlower(id) {
  const check = confirm("Удалить этот цветок?");
  if (!check) return;

  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.ok) {
      alert(" Удалено!");
      getFlowers();
    }
  } catch (err) {
    console.error("Ошибка при удалении:", err);
  }
}

// Отображаем товары
function renderFlowers(flowers) {
  const shop = document.getElementById("shop");
  shop.innerHTML = flowers.map(f => `
    <div class="card">
      <img src="${f.image}" alt="${f.name}">
      <h2>${f.name}</h2>
      <p>${f.price}</p>
      <button onclick="deleteFlower(${f.id})">Удалить</button>
    </div>
  `).join("");
}

getFlowers();

