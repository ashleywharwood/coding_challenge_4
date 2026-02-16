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

// Discount Loop Using Switch Statement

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
product.discountedPrice = (product.price * (1 - discount));  
}

// Output the discounted prices

console.log("Discounted Prices:");

for (let product of products) {
    console.log(`${product.name}: Original Price: $${product.price}, Discounted Price: $${product.discountedPrice.toFixed(2)}`);
}


// Customer type options
let customerOptions = {
    student: "5%",
    senior: "7%",
    regular: "0%"
};

console.log("Available Customer Types and Discounts:");
console.log(customerOptions);


// Checkout Simulation with Customer Types and Additional Discounts

const customerTypes = ["student", "senior", "regular"];

for (let customerNum = 1; customerNum <= 3; customerNum++) {

    // Randomly assign a type
    const customerType =
        customerTypes[Math.floor(Math.random() * customerTypes.length)];

    let additionalDiscount = 0;

    // Customer Type Discounts Using If-Else Statements
    if (customerType === "student") {
        additionalDiscount = 0.05;
    }
    else if (customerType === "senior") {
        additionalDiscount = 0.07;
    }
    else {
        additionalDiscount = 0;
    }

    console.log(`--- Customer ${customerNum} (${customerType}) ---`);

    let total = 0;

    for (let product of products) {

        if (product.inventory > 0) {

            total += product.discountedPrice;

            product.inventory--; // reduce inventory
        }
    }

    total = total * (1 - additionalDiscount);

    console.log(`Total: $${total.toFixed(2)}`);
}

// Key/Value Pairs for Products

console.log("Single Product Details");

let sampleProduct = products[0];

for (let key in sampleProduct) {
    console.log(`${key}: ${sampleProduct[key]}`);
}

// Destrucring and Object.entries for Product Details 
console.log("All Products After Inventory Updates");

for (let product of products) {

    console.log(`Product: ${product.name}`);

    for (let [key, value] of Object.entries(product)) {
        console.log(`${key}: ${value}`);
    }
} 