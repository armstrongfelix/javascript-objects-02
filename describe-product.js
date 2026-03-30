let product = {
  name: "Techno Spark 10",
  price: 250000,
  stock: 50,
};

function describeProduct(product) {
  console.log(
    `Product: ${product.name}   |    Price: ${product.price}   |   Stock: ${product.stock} units`,
  );
}

describeProduct(product);
