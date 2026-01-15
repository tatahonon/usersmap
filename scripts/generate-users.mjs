import fs from "node:fs";

const N = 10000;
const LAT_MIN = 48.0, LAT_MAX = 52;
const LON_MIN = 23.0, LON_MAX = 35;

const pool = ["music", "react", "hiking", "travel", "books", "coffee", "photography", "gaming", "cooking", "fitness", "design", "typescript"];
const names = ["Lilia", "Maria", "Anastasia", "Natalia", "Nika", "Mike","Volodimir", "Sasha", "Max", "Dima", "Eduard"]

const rand = (min, max) => Math.random() * (max - min) + min;

const pickInterests = () => {
  const count = Math.floor(rand(1, 5));
  const set = new Set();
  while (set.size < count) set.add(pool[Math.floor(rand(0, pool.length))]);
  return [...set];
};
const pickName = () => {
    const currentName = names[Math.floor(rand(0, names.length))];
    return currentName;
};

const users = Array.from({ length: N }, (_, i) => ({
  id: i + 1,
  name: pickName(),
  lat: +rand(LAT_MIN, LAT_MAX).toFixed(6),
  lon: +rand(LON_MIN, LON_MAX).toFixed(6),
  interests: pickInterests(),
}));

fs.mkdirSync("mock", { recursive: true });
fs.writeFileSync("mock/users.json", JSON.stringify({ users }, null, 2), "utf-8");
