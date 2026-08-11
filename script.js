// Task 1 — Product Cards
// const productsContainer = document.querySelector(".cart-con");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>${c.title}</h3>

//                 <img src="${c.image}" width="200">

//                 <p>Price : $${c.price}</p>

//                 <p>Category : ${c.category}</p>

//                 <p>Rating : ${c.rating.rate}</p>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 2 — Product Description
// const productsContainer = document.querySelector(".cart-con");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>Title : ${c.title}</h3>

//                 <p>
//                     Description : ${c.description.slice(0, 50)}
//                 </p>

//                 <p>Price : $${c.price}</p>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 3 — Product List
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>Product : ${c.title}</h3>

//                 <p>Price : $${c.price}</p>

//                 <p>Category : ${c.category}</p>

//                 <img src="${c.image}" width="200">

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 4 — Product Image Gallery
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const image = document.createElement("img");

//             image.src = c.image;

//             image.width = 200;

//             productsContainer.append(image);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 5 — Category Display
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>Title : ${c.title}</h3>

//                 <p>Category : ${c.category}</p>

//                 <p>Price : $${c.price}</p>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 6 — Product Details Card
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>${c.title}</h3>

//                 <img src="${c.image}" width="200">

//                 <p>Description : ${c.description}</p>

//                 <p>Category : ${c.category}</p>

//                 <p>Price : $${c.price}</p>

//                 <p>Rating : ${c.rating.rate}</p>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 7 — Rating Details
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>Product : ${c.title}</h3>

//                 <p>Rating : ${c.rating.rate}</p>

//                 <p>Reviews : ${c.rating.count}</p>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 8 — First 20 Characters
// const productsContainer = document.querySelector(".cart-con");

// console.log(productsContainer);

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         console.log(products);

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>Title : ${c.title}</h3>

//                 <p>
//                     <b>Description :</b>
//                     ${c.description.slice(0, 20)}
//                 </p>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 9 — Change Button Content
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <h3>${c.title}</h3>

//                 <img src="${c.image}" width="200">

//                 <button>Buy for $${c.price}</button>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Task 10 — Complete Product Card
// const productsContainer = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             const card = document.createElement("div");

//             card.innerHTML = `

//                 <hr>

//                 <img src="${c.image}" width="200">

//                 <h3>Title : ${c.title}</h3>

//                 <p>Category : ${c.category}</p>

//                 <p>
//                     Description :
//                     ${c.description}
//                 </p>

//                 <p>Price : $${c.price}</p>

//                 <p>Rating : ${c.rating.rate}</p>

//                 <p>Reviews : ${c.rating.count}</p>

//                 <button>BUY NOW</button>

//                 <hr>

//             `;

//             productsContainer.append(card);

//         });

//     })

//     .catch(error => {

//         console.log("Error fetching products:", error);

//     });

// Bonus Challenge — Task 10
// const container = document.querySelector(".api");

// fetch("https://fakestoreapi.com/products")

//     .then(response => response.json())

//     .then(products => {

//         products.forEach(c => {

//             let productCard = document.createElement("div");

//             productCard.innerHTML = `

//                 <img src="${c.image}" width="200">

//                 <h3>Title : ${c.title}</h3>

//                 <p>Category : ${c.category}</p>

//                 <p>Description : ${c.description}</p>

//                 <p>Price : $${c.price}</p>

//                 <p>Rating : ${c.rating.rate}</p>

//                 <p>Reviews : ${c.rating.count}</p>

//                 <button>BUY NOW</button>

//             `;

//             container.append(productCard);

//         });

//     })

//     .catch(error => {

//         console.log("Error :", error);

//     });