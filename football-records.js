const footballClubs = [
  {
    name: "Real Madrid",
    wins: 24,
    draws: 6,
    losses: 4,
  },
  {
    name: "Manchester City",
    wins: 26,
    draws: 5,
    losses: 3,
  },
  {
    name: "Bayern Munich",
    wins: 22,
    draws: 4,
    losses: 6,
  },
  {
    name: "Arsenal",
    wins: 23,
    draws: 5,
    losses: 5,
  },
  {
    name: "Inter Milan",
    wins: 25,
    draws: 7,
    losses: 2,
  },
];

function calculatePoints(clubs) {
  let highestPoint = null;
  let clubWithHighestPoint;
  for (i = 0; i < clubs.length; i++) {
    let pointTotal =
      Number(clubs[i].wins) * 3 +
      Number(clubs[i].draws) * 1 +
      Number(clubs[i].losses) * 0;
    clubs[i]["totalPoint"] = pointTotal;
    if (highestPoint < clubs[i]["totalPoint"]) {
      highestPoint = clubs[i]["totalPoint"];
      clubWithHighestPoint = clubs[i].name;
    }
    console.log(
      `Club: ${clubs[i].name}         |       Totol Points: ${clubs[i].totalPoint}`,
    );
  }
  console.log(`Club with Highest Point: ${clubWithHighestPoint}`);
}

calculatePoints(footballClubs);
