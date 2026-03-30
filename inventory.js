let inventory = [
  { item: "Pen", price: 50, quantity: 200 },
  { item: "Notebook", price: 350, quantity: 80 },
  { item: "Ruler", price: 100, quantity: 150 },
  { item: "Eraser", price: 30, quantity: 300 },
  { item: "Marker", price: 200, quantity: 60 },
];

function inventoryStatus(inventory) {
  let itemWithHighestStock = null;
  let highestStock = null;
  let totalStockValue = null;

  for (i = 0; i < inventory.length; i++) {
    let stockValue = inventory[i].price * inventory[i].quantity;

    if (stockValue > 15000) {
      console.log(`Stocks grateer than ₦15000`);
      console.log(`Name:  ${inventory[i].item}`);
    }

    if (highestStock < stockValue) {
      highestStock = stockValue;
      itemWithHighestStock = inventory[i].item;
    }
    totalStockValue += stockValue;
  }

  console.log(`Item with highest stock:   ${itemWithHighestStock}`);
  console.log(`Total Stock:   ${totalStockValue}`);
}

inventoryStatus(inventory);
