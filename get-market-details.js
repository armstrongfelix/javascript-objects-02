/*
You have this object:

```jsx
let market = {
  name: "Balogun Market",
  location: "Lagos Island",
  totalStalls: 400,
  openDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
};
```

- Print the market name and location as one sentence: `"Balogun Market is located in Lagos Island"`
- Print how many open days the market has using `.length`
- Use a `for` loop to print each open day
*/

let market = {
  name: "Balogun Market",
  location: "Lagos Island",
  totalStalls: 400,
  openDays: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
};

function getMarketDetails(market) {
  console.log(
    `
${market.name} is located in  ${market.location}
it opens ${market.openDays.length} days a week
      `,
  );
  for (let i in market["openDays"]) {
    console.log(market.openDays[i]);
  }
}

getMarketDetails(market);
