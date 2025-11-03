const cartItems = [
    { id: 'p-001', name: 'Daraz Laptop Bag', price: 1500, quantity: 1 },
    { id: 'p-002', name: 'Walton USB-C Cable', price: 350, quantity: 2 },
    { id: 'p-003', name: 'Aarong Kurta', price: 2200, quantity: 1 },
]

const subTotal = cartItems.reduce((subTotal, product) => {
    return subTotal + product.price * product.quantity;
}, 0)
// console.log(subTotal)

const players = [
    { name: 'Jamal Bhuyan', sore: 88 },
    { name: 'Shekh Morsalin', sore: 81 },
    { name: 'Rakib Hossain', sore: 95 },
    { name: 'Topu Barman', sore: 91 },
    { name: 'Sohel Rana', sore: 72 },
]

const bestScorer = players.reduce((bestPlayer, player) => {
    if (bestPlayer.sore > player.sore) {
        return bestPlayer;
    }
    return player;
}, players[0])

console.log(bestScorer)