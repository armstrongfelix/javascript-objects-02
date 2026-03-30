let employees = [
  { name: "Tunde", role: "Manager", salary: 350000 },
  { name: "Sola", role: "Developer", salary: 280000 },
  { name: "Kemi", role: "Designer", salary: 220000 },
  { name: "Femi", role: "Manager", salary: 370000 },
  { name: "Lola", role: "Developer", salary: 260000 },
];

function printEmployeesSummary(employees) {
  let totalSalary = null;
  let minimumSalary = employees[1].salary;

  for (i = 0; i < employees.length; i++) {
    totalSalary += employees[i].salary;
    if (minimumSalary > employees[i].salary) {
      minimumSalary = employees[i].salary;
    }

    if (employees[i].role == "Developer") {
      for (j in employees[i]) {
        console.log(employees[i][j]);
      }
    }
  }

  console.log(
    `\nMinimum Salary to be paid: ${minimumSalary} \nTotal Employee Salary: ${totalSalary}`,
  );
}

printEmployeesSummary(employees);
