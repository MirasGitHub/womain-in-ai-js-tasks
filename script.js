//ლექცია 3:
//ამოცანა 1: ლუწი რიცხვების ჯამი

function sumEvenNumbers(n) {
  let result = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      result += i;
    }
  }
  return result;
}
sumEvenNumbers(10);

//ამოცანა 2: მასივში მაქსიმალური რიცხვის პოვნა
const findMax = function (numsArray) {
  let max = numsArray[0];

  for (const el of numsArray) {
    if (el > max) {
      max = el;
    }
  }

  return max;
};

findMax([14, 89, 23, 95, 42]);

//ამოცანა 3: სიტყვის შებრუნება
const reverseText = (str) => {
  return str.split("").reverse().join("");
};

reverseText("JavaScript");

//ამოცანა 4: სტუდენტების სტატუსის გენერატორი
const students = [
  { name: "ნინო", points: 92 },
  { name: "ლიკა", points: 58 },
  { name: "მარიამი", points: 75 },
  { name: "თეონა", points: 45 },
];

const getPassingStudents = (list) => {
  const resultArr = [];
  for (const el of list) {
    if (el.points >= 70) {
      resultArr.push(el.name);
    }
  }

  return resultArr;
};

getPassingStudents(students);

//ამოცანა 5: გამრავლების ტაბულა
function printMultiplicationTable(num) {
  for (let i = 1; i <= 10; i++) {
    if (i === 5) {
      continue;
    }

    console.log(`${num} x ${i} = ${num * i}`);
  }
}

printMultiplicationTable(6);

//ამოცანა 6: პაროლის შემოწმების სიმულაცია (while ციკლი)
function checkAttempts(passwords, correctPassword) {
  let index = 0;
  let isCorrect = false;

  while (index < passwords.length) {
    if (passwords[index] === correctPassword) {
      isCorrect = true;
      break;
    }
    index++;
  }
  return isCorrect ? "წვდომა დაშვებულია!" : "ანგარიში დაბლოკილია!";
}

console.log(checkAttempts(["abcd", "4444", "thnlk"], "thnjlk"));
