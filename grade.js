const studentRecords = [
  {
    name: "Amina Okoro",
    scores: {
      mathematics: 40,
      englishLanguage: 26,
      civicEducation: 75,
      computerStudies: 95,
      economics: 81,
    },
  },
  {
    name: "Liam Chen",
    scores: {
      mathematics: 54,
      englishLanguage: 85,
      civicEducation: 50,
      computerStudies: 98,
      economics: 55,
    },
  },
  {
    name: "Sarah Jenkins",
    scores: {
      mathematics: 62,
      englishLanguage: 78,
      civicEducation: 58,
      computerStudies: 70,
      economics: 91,
    },
  },
  {
    name: "Diego Rodriguez",
    scores: {
      mathematics: 0,
      englishLanguage: 82,
      civicEducation: 9,
      computerStudies: 4,
      economics: 7,
    },
  },
  {
    name: "Fatima Al-Sayed",
    scores: {
      mathematics: 41,
      englishLanguage: 45,
      civicEducation: 2,
      computerStudies: 19,
      economics: 74,
    },
  },
];

function getStudentResults(studentRecords) {
  function calculateAverage(m, en, c, co, e) {
    let average = (m + en + c + co + e) / 5;
    return average;
  }
  function calculateTotalScore(m, en, c, co, e) {
    let total = m + en + c + co + e;
    return total;
  }
  let A = 0;
  let F = 0;

  for (let i = 0; i < studentRecords.length; i++) {
    let student = studentRecords[i];
    let averageScore = calculateAverage(
      student.scores.mathematics,
      student.scores.englishLanguage,
      student.scores.civicEducation,
      student.scores.computerStudies,
      student.scores.economics,
    );
    let studentTotal = calculateTotalScore(
      student.scores.mathematics,
      student.scores.englishLanguage,
      student.scores.civicEducation,
      student.scores.computerStudies,
      student.scores.economics,
    );
    student["averageScore"] = averageScore;
    student["totalScore"] = studentTotal;
    if (averageScore >= 70 && averageScore <= 100) {
      student["grade"] = "A";
    } else if (averageScore >= 60) {
      student["grade"] = "B";
    } else if (averageScore >= 50) {
      student["grade"] = "C";
    } else if (averageScore >= 40) {
      student["grade"] = "C";
    } else if (averageScore >= 0 && averageScore <= 40) {
      student["grade"] = "F";
    } else {
      student["grade"] = "N/A";
    }

    if (student.grade == "A") {
      A++;
    }
    if (student.grade == "F") {
      F++;
    }
    console.log(
      `${student.name}  |  Avg:${student.averageScore}  | Grade: ${student.grade} \n`,
    );
  }
  console.log(`${A} Scored A \n${F} Scored F`);
}

getStudentResults(studentRecords);
