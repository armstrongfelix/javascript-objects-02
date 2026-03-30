/*
Create an array of 6 objects. Each object represents a student with a `name` (string) and three scores: `math`, `english`, and `science` (all numbers).

Use a `for` loop to:

- Calculate each student’s average score
- Print: `"Emeka's average is 74"` (use the student’s name)
- Track and print the name of the student with the highest average
*/
let students = [
  {
    name: "John",
    scores: {
      English: 70,
      Mathematics: 67,
      Science: 80,
    },
  },

  {
    name: "Emmanuel",
    scores: {
      English: 77,
      Mathematics: 60,
      Science: 99,
    },
  },

  {
    name: "Jennifer",
    scores: {
      English: 70,
      Mathematics: 67,
      Science: 80,
    },
  },

  {
    name: "Peter",
    scores: {
      English: 50,
      Mathematics: 87,
      Science: 90,
    },
  },

  {
    name: "Orji",
    scores: {
      English: 60,
      Mathematics: 57,
      Science: 50,
    },
  },

  {
    name: "Joy",
    scores: {
      English: 70,
      Mathematics: 66,
      Science: 80,
    },
  },
];

function getStudentResult(students) {
  function calculateAverage(a, b, c) {
    let average = (a + b + c) / 3;
    return average.toFixed(2);
  }

  for (let i = 0; i < students.length; i++) {
    let a = students[i].scores.English;
    let b = students[i].scores.Mathematics;
    let c = students[i].scores.Science;

    let avg = calculateAverage(a, b, c);
    students[i]["AverageScore"] = Number(avg);
  }

  let highestAverage = null;
  for (i of students) {
    if (i.AverageScore > highestAverage) {
      highestAverage = i.AverageScore;
    }
    console.log(`${i.name}'s Average is ${Number(i.AverageScore)}`);
  }

  console.log(`Highest Average is: ${highestAverage}`);
}

getStudentResult(students);

// console.log(students);
