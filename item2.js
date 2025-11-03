const items = [
  {
    "id": 1,
    "name": "Basic Hosting",
    "price": 299.0,
    "catagory": "Hosting",
    "reating": 4.2,
    "stack": ["Nginx", "Node.js", "MySQL"]
  },
  {
    "id": 2,
    "name": "E-commerce Starter",
    "price": 1499.99,
    "catagory": "E-commerce",
    "reating": 4.7,
    "stack": ["React", "Node.js", "MongoDB", "Stripe"]
  },
  {
    "id": 3,
    "name": "Landing Page Design",
    "price": 499.5,
    "catagory": "Design",
    "reating": 4.5,
    "stack": ["HTML", "CSS", "JavaScript"]
  },
  {
    "id": 4,
    "name": "Pro API Plan",
    "price": 999.0,
    "catagory": "API",
    "reating": 4.6,
    "stack": ["Express", "Postgres", "Redis"]
  },
  {
    "id": 5,
    "name": "Mobile App Basic",
    "price": 1999.0,
    "catagory": "Mobile",
    "reating": 4.3,
    "stack": ["React Native", "Firebase"]
  },
  {
    "id": 6,
    "name": "SEO Optimization",
    "price": 799.0,
    "catagory": "Marketing",
    "reating": 4.4,
    "stack": ["Analytics", "On-Page SEO", "Link Building"]
  },
  {
    "id": 7,
    "name": "Fullstack Bootcamp",
    "price": 2499.0,
    "catagory": "Education",
    "reating": 4.9,
    "stack": ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"]
  },
  {
    "id": 8,
    "name": "Security Audit",
    "price": 1299.0,
    "catagory": "Security",
    "reating": 4.8,
    "stack": ["Penetration Testing", "OWASP", "Encryption"]
  },

  // 🆕 Added More Mobile Items
  {
    "id": 9,
    "name": "Mobile App Pro",
    "price": 2999.0,
    "catagory": "Mobile",
    "reating": 4.7,
    "stack": ["React Native", "Redux", "Firebase", "Push Notifications"]
  },
  {
    "id": 10,
    "name": "Mobile Game Starter",
    "price": 1799.0,
    "catagory": "Mobile",
    "reating": 4.5,
    "stack": ["Unity", "C#", "Firebase", "AdMob"]
  },
  {
    "id": 11,
    "name": "iOS App Development",
    "price": 3499.0,
    "catagory": "Mobile",
    "reating": 4.8,
    "stack": ["Swift", "Xcode", "CoreData", "API Integration"]
  },
  {
    "id": 12,
    "name": "Android App Advanced",
    "price": 3299.0,
    "catagory": "Mobile",
    "reating": 4.6,
    "stack": ["Kotlin", "Jetpack Compose", "Room DB", "Retrofit"]
  },
  {
    "id": 13,
    "name": "Cross-Platform Hybrid App",
    "price": 2799.0,
    "catagory": "Mobile",
    "reating": 4.7,
    "stack": ["Flutter", "Dart", "Firebase", "API Integration"]
  }
];


const product = items.filter((it) => it.catagory === "Mobile").sort((a, b) => b.reating - a.reating).slice(0, 3).map((list) => {
  return {
    name: list.name,
    price: list.price,
    reating : list.reating
  }
})

console.log(product)
