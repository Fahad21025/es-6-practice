const products = [
    {id:1, name : "laptop", price:45000, color:"silver"},
    {id:2, name: "mobile", price:15000, color:"black"},
    {id:3, name: "watch", price:5000, color:"red"},
    {id:4, name:"tablet", price:20000, color:"white"},
   
]

// const productNames = products.map(product => product.name);
// console.log(productNames);
// const productsPrices = products.map(product => product.price);
// console.log(productsPrices);
// const productsColors = products.map(product => product.color);
// console.log(productsColors);
// const productsDetails = products.map(product => `${product.name} - ${product.price} - ${product.color}`);
// console.log(productsDetails);



// const updateProducts = products.map(product => {
//     if (product.id === 2) {
//         return { ...product, price: 16000 };
//     }
//     return product;
// });
// console.log(updateProducts);

  const expensiveProducts = products.filter(product => product.price > 10000);
  console.log(expensiveProducts);
