let products = [
{ id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
{ id: "P02", name: "Chuột không day Logitech", price: 45, category: "Phụ kiện", inStock: true },
{ id: "P03", name: "Ban phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
{ id: "P04", name: "Man hinh Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
{ id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true },
];

const listProduct = () => {
    const list = products.filter(item => item.inStock === true).sort((item, index) => index.price - item.price);

    console.log(list);
};

listProduct();

const getAccessoryNames = () => {
    const accessoryNames = products.filter(item => item.category === "Phụ kiện").map(item => item.name);

    console.log(accessoryNames);
};
getAccessoryNames();

const sumProducts = () => {
    const totalValue = products.filter(item => item.inStock === true).reduce((sum, item) => sum + item.price, 0);

    console.log(totalValue);
};

sumProducts();