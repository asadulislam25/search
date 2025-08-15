const products = [
    {id: 1, name: "walton mobile phone", price: 12000},
    {id: 1, name: "walton Laptop", price: 50000},
    {id: 1, name: "samaung mobile phone", price: 20000},
    {id: 1, name: "mi mobile phone", price: 40000},
    {id: 1, name: "hp laptop", price: 70000},
    {id: 1, name: "itel mobile phone", price: 11000},
    {id: 1, name: "apple phone", price: 120000}
];

function search(products, search) {
    const mached = [];
    for (let product of products) {
        // console.log(product.name.includes(search)); 
        if (product.name.toLowerCase().includes(search.toLowerCase())) {
            mached.push(product);
        }
    }
    return mached;
}

let report = search(products, "LaptoP");
console.log(report);
