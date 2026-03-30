let school = {
  name: "Greenfield Academy",
  classes: [
    { className: "JSS 1", students: 45 },
    { className: "JSS 2", students: 38 },
    { className: "JSS 3", students: 50 },
    { className: "SS 1", students: 42 },
    { className: "SS 2", students: 36 },
    { className: "SS 3", students: 29 },
  ],
};

function getSchoolSummary(school) {
  let totalPopulation = null;
  console.log(school.name);
  for (let i = 0; i < school.classes.length; i++) {
    console.log(
      `Class: ${school.classes[i].className}    Sudents: ${school.classes[i].students}`,
    );

    totalPopulation += school.classes[i].students;
  }
  console.log(`Grand Total:  ${totalPopulation}`);
}

getSchoolSummary(school);
