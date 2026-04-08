import promptSync from "prompt-sync";

const prompt = promptSync();

const products = [
    { id: 1, name: "Apple iPhone Pro Max", price: 4500 },
    { id: 2, name: "Apple iPad Pro 12.9-inch", price: 5600 },
    { id: 3, name: "Samsung Galaxy Ultra", price: 3900 },
    { id: 4, name: "Microsoft Surface Book", price: 6700 },
    { id: 5, name: "Sony PlayStation Pro", price: 3500 },
    { id: 6, name: "Dell XPS 13", price: 4500 },
    { id: 7, name: "LG 75-inch OLED TV", price: 9800 },
    { id: 8, name: "Bose QuietComfort", price: 1800 },
    { id: 9, name: "Sony Wireless Headphones", price: 1600 },
];

const cart = [];

function addItem() {

    console.log("\nAvailable products:");

    products.forEach(product => {
        console.log(`(${product.id}) ${product.name} - $${product.price}`);
    });

    const productId = parseInt(prompt("Enter product ID: "));
    const quantity = parseInt(prompt("Enter quantity: "));

    const product = products.find(p => p.id === productId);

    if (product) {

        const cartItem = cart.find(item => item.id === productId);

        if (cartItem) {
            cartItem.quantity += quantity;
        }
        else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        console.log("Item added.");

    }
    else {
        console.log("Invalid product.");
    }

}

function menu() {

    console.log("\n(1) Add item");
    console.log("(2) Change quantity");
    console.log("(3) Delete item");
    console.log("(4) Display invoice");

    const choice = prompt("Choose option: ");

    return choice;
}

const choice = menu();

console.log("You selected:", choice);