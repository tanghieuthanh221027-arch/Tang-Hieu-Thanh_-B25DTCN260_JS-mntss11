let products = [
    { id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true },
    { id: "P02", name: "Chuột không dây Logitech", price: 45, category: "Phụ kiện", inStock: true },
    { id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false },
    { id: "P04", name: "Màn hình Dell UltraSharp", price: 450, category: "Màn hình", inStock: true },
    { id: "P05", name: "Tai nghe Sony WH-100XM5", price: 350, category: "Phụ kiện", inStock: true },
];

function showProduct(products, id) {
    let productInfo = products.find(product => product.id === id);
    if(productInfo){
        console.log(productInfo);
    }else {
        console.log("Không có mã sp");
    }
}

function checkStock(products) {
    let checked = products.every(product => product.price > 0);
    if (!checked) {
        console.log("Có sp có giá <= 0");
    } else {
        console.log("Tất cả sp đều có giá > 0");
    }
}

function formatDisplay(products) {
    let catalogDisplay = products.map((product, index) => `${product.name} - Giá : ${product.price} | Trạng thái : ${product.inStock = true ? "Còn hàng" : "Hết hàng"}`);
    console.log(catalogDisplay);
}

showProduct(products , "P03");
checkStock(products);
formatDisplay(products);