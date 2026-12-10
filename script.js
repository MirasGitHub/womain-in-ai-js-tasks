
function maxFrequentWord(text) {
  if (!text || typeof text !== "string") return null;

  const words = text.toLowerCase()
    .replace(/[^\p{L}\p{N}\s']/gu, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  
  console.log(words)
  
  if (words.length === 0) return null;

  const counts = new Map();
  console.log("counts-", counts);

  let bestWord = null;
  let maxCount = 0;

  for (const word of words) {
    const nextCount = (counts.get(word) || 0) + 1;
    counts.set(word, nextCount)

    if (nextCount > maxCount) {
      maxCount = nextCount;
      bestWord = word;
    }
  }

  return {word: bestWord, count:maxCount}

}

const sampleText = "კოდი კარგია, როცა კოდი სუფთაა და კოდი მარტივად იკითხება"
console.log(maxFrequentWord(sampleText));

function doubleEvents(numbers) {
  
  return numbers.filter((num) => num % 2 === 0).map(num => num * 2);
}

console.log(doubleEvents([1, 2, 3, 4, 5, 6, 7, 8]));


function checkPassword(password) {
  const hasLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);

  if (hasLength && hasUpperCase && hasNumber) {
    return "ძლიერი პაროლი"
  }
  return "სუსტი პაროლი, საჭიროა მინიმუმ 8 სიმბოლო, დიდი ასო და ციფრი";
}

console.log(checkPassword("mira123"))
console.log(checkPassword("MiraNda123"));


function totalPrise(cart) {
  let sum = 0;
  for (const item of cart) {
    sum += item.price * item.quantity;
  }

  return `sum: ${sum}`;
}

const cart = [
  {name: 'bread',price: 1.8, quantity: 2},
  {name: 'milk',price: 6.8, quantity: 1},
  {name: 'apple',price: 3.8, quantity: 4},
]

console.log(totalPrise(cart));

function reverseWord(word){
  return word.split("").reverse().join("");
}
console.log(reverseWord("gamarjoba"));
console.log(reverseWord("nakhvamdis"));

function applyDiscount(price, discountPercentage) {
  const discountAmount = (price * discountPercentage) / 100;

  return price - discountAmount;
}

console.log(applyDiscount(300, 10));
console.log(applyDiscount(1000, 50));
console.log(applyDiscount(200, 20));


function average(numbers) {
  if (numbers.length === 0) return 0;

  let sum = 0;

  for (const num of numbers) {
    sum += num;
  }

  return sum / numbers.length;
}

console.log(average([10, 20, 30]));
console.log(average([15, 30, 50]));

function check(num) {
  if (num > 0) {
    return "დადებითი"
  } else if (num < 0) {
    return "უარყოფითი"
  } else {
    return "ნული"
  }
    
}

console.log(check(20));
console.log(check(-90));
console.log(check(0));