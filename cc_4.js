// Product Information 

let products = [
    {
        name: "laptop",
        category: "electronics",
        price: 899.99, 
        inventory: 20
    },
    {
        name: "smartphone",
        category: "electronics",
        price: 499.99,
        inventory: 15
    },
    {
        name: "sweater",
        category: "apparel",
        price: 29.99,
        inventory: 30
    },
    {
        name: "coffeemaker",
        category: "household",
        price: 79.99,
        inventory: 27
    },
    {
        name: "bread",
        category: "groceries",
        price: 2.99,
        inventory: 50
    }
]

// Discount Loop

for (let product of products) {
    let discount = 0;

    switch (product.category) {
        case "electronics":
            discount = 0.20;
            break;
        case "apparel":
            discount = 0.15;
            break;  
        case "household":
            discount = 0.10;
            break;
        case "groceries":
            discount = 0.10;
            break;
        
        default:
            discount = 0;
    }
product.discountedPrice = (product.price * (1 - discount)).toFixed(2);  
}

// Output the discounted prices
for (let product of products) {
    console.log(`${product.name}: Original Price: $${product.price}, Discounted Price: $${product.discountedPrice}`);
}


