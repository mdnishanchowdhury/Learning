const postArray = [
    { id: 'p-001', title: 'Intro to SQR', auther: "Alex" },
    { id: 'p-002', title: 'Data SStructures in Js', author: "Beth" },
    { id: 'p-003', title: 'Understanding', auther: "Chirs" },
    { id: 'p-004', title: 'CSS Grid Tricks', auther: "Alex" },
]

const lookupTable = postArray.reduce((table, post) => {
    table[post.id] = post;
    return table
}, {})
// console.log(lookupTable)

for (let post in lookupTable) {
    console.log(lookupTable[post])
}

// const post = lookupTable['p-003']

// console.log(post)