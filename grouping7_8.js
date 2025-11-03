const surveyResponses = [
    "A", "C", "B", "A", "B", "C", "A", "B", "D", "A", "C", "B", "A"
]
const count = surveyResponses.reduce((table, response) => {
    if (table[response]) {
        table[response] = table[response] + 1;
    }
    else {
        table[response] = 1;
    }
    return table;
}, {})

// console.log(count);

const sales = [
    { id: 'p-001', name: 'Daraz Laptop Bag', price: 1500, quantity: 1, category: "Electronics" },
    { id: 'p-002', name: 'Walton USB-C Cable', price: 350, quantity: 2, category: "Electronics" },
    { id: 'p-003', name: 'Aarong Kurta', price: 2200, quantity: 1, category: "Fashion" },
    { id: 'p-004', name: 'Rokomari Programming Book', price: 850, quantity: 1, category: "Books" },
    { id: 'p-005', name: 'Kaspersky Antivirus', price: 1200, quantity: 1, category: "Software" },
    { id: 'p-006', name: 'Walton Bluetooth Speaker', price: 1800, quantity: 1, category: "Electronics" },
];

const totalSalesByCategory = sales.reduce((table, sale) => {
    const { category, price, quantity } = sale;

    if (!table[category]) {
        table[category] = {
            totalRevenue: 0,
            itemCount: 0,
        }

    }
    table[category].totalRevenue += price * quantity;
    table[category].itemCount += quantity

    return table;
}, {})

console.log(totalSalesByCategory)