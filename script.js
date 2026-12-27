const card = document.getElementById("card");
const nameEl = document.getElementById("character-name");
const statsBlock = document.getElementById("stats");
const inventoryBlock = document.getElementById("inventory");
const overlay = document.getElementById("overlay");

document.getElementById("stats-btn").addEventListener("click", () => {
  statsBlock.classList.remove("hidden");
  inventoryBlock.classList.add("hidden");
});

document.getElementById("inventory-btn").addEventListener("click", () => {
  inventoryBlock.classList.remove("hidden");
  statsBlock.classList.add("hidden");
});

const characters = {
  warrior: {
    name: "Воин",
    strength: 15,
    agility: 5,
    intellect: 9,
    items: ["Меч", "Щит", "Зелье"],
  },
  mage: {
    name: "Маг",
    strength: 4,
    agility: 7,
    intellect: 16,
    items: ["Посох", "Книга заклинаний", "Зелье"],
  },
  rogue: {
    name: "Разбойник",
    strength: 8,
    agility: 16,
    intellect: 3,
    items: ["Кинжал", "Веревка", "Отмычки"],
  },
};

document.getElementById("theme-select").addEventListener("change", (event) => {
  const theme = event.target.value;
  const hero = characters[theme];
  card.classList.remove("warrior", "mage", "rogue");
  card.classList.add(theme);
  nameEl.textContent = hero.name;
  document.getElementById("strength").textContent = hero.strength;
  document.getElementById("agility").textContent = hero.agility;
  document.getElementById("intellect").textContent = hero.intellect;
  xp = 0;
  document.getElementById("xp-count").textContent = xp;

  inventoryBlock.innerHTML = "";
  hero.items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item; 
    inventoryBlock.appendChild(li); 
  });
});

let xp = 0;

document.getElementById("xp-btn").addEventListener("click", () => {
  xp += 10;
  document.getElementById("xp-count").textContent = xp;
});

document.getElementById("quest-btn").addEventListener("click", () => {
  overlay.classList.remove("hidden");
});

document.getElementById("ok-btn").addEventListener("click", () => {
  overlay.classList.add("hidden");
});
