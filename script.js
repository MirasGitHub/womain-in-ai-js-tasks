const products = [
  {
    id: 1,
    name: "Laptop Pro",
    price: 2800,
    category: "electronics",
    inStock: true,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    price: 75,
    category: "electronics",
    inStock: true,
  },
  { id: 3, name: "Coffee Maker", price: 190, category: "home", inStock: false },
  { id: 4, name: "Desk Lamp", price: 120, category: "home", inStock: true },
  {
    id: 5,
    name: "Mechanical Keyboard",
    price: 240,
    category: "electronics",
    inStock: true,
  },
];

//ამოცანა 1: სტრიქონების ფორმატირება (map)
products.map((el) => {
  const result = `${el.name} - ${el.price}₾`;
  console.log(result);
  return result;
});

//ამოცანა 2: მარაგში არსებული "home" კატეგორიის პროდუქტები (filter)
const filteredProducts = products.filter((el) => {
  return el.category === "home" && el.inStock;
});

console.log(filteredProducts);

//ამოცანა 3: მარაგში არსებული პროდუქტების ჯამური ფასი (reduce)
const sum = products.reduce(
  (acc, product) => (product.inStock ? acc + product.price : acc),
  0
);

console.log(sum);

//ამოცანა 4: დალაგება ფასის კლებადობით საწყისი მასივის შეუცვლელად (sort)
const sortedArr = [...products].sort((a, b) => b.price - a.price);
console.log(sortedArr);

//ამოცანა 5: თითოეული კატეგორიის პროდუქტების რაოდენობა (reduce)
const categoryQuantity = products.reduce((acc, product) => {
  acc[product.category] = (acc[product.category] || 0) + 1;
  return acc;
}, {});
console.log(categoryQuantity);

//ამოცანა 6: კომპლექსური ჯაჭვი — ელექტრონიკის პროდუქტების სია ფასის ზრდადობით (filter + sort + map)
const result = products
  .filter((el) => el.category === "electronics")
  .sort((a, b) => a.price - b.price)
  .map((p) => p.name);

console.log(result);
