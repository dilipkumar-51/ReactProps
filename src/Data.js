let bikesData = [
    {
        src: "../public/images/CBR1000RR.jpg" ,
        name: "CBR1000RR",
        cc: 1000, 
        isSold: "true",
        quantity: 10,
        specs: ["330HP","150NM"]
    },
    {
        src: "../public/images/BMW.jpg",
        name: "BMW T90",
        cc: 1250,
        isSold: "false", 
        quantity: 24, 
        specs: ["250HP","160NM"]
    },
    {
        src:"../public/images/Ducati.jpg",
        name:"Ducati Panigale V2" ,
        cc:1199 ,
        isSold:"true" ,
        quantity:11 ,
        specs:["270HP","166NM"]
    },
    {
        src: "../public/images/TriumphAprilia.jpg" ,
        name: "TriumphAprilia" ,
        cc: 1200 ,
        isSold: "true", 
        quantity: 9 ,
        specs: ["240HP","140NM"]
    },
    {
        src: "../public/images/SuperLeggeraV4.jpg" ,
        name: "SuperLeggeraV4" ,
        cc: 1000 ,
        isSold: "true" ,
        quantity: 17,
        specs: ["350HP","200NM"]
    },
    {
        src: "../public/images/YZF-R1.jpg",
        name: "YZF-R1",
        cc: 1000,
        isSold: "false",
        quantity: 23,
        specs: ["325HP","170NM"]
    },
    {
        src: "../public/images/Honda.jpg",
        name: "Honda",
        cc: 1000, 
        isSold: "true", 
        quantity: 22, 
        specs: ["330HP","150NM"]
    },
    {
        src:"../public/images/Kawasaki.jpg",
        name:"Kawasaki" ,
        cc:1000,
        isSold:"true" ,
        quantity:18,
        specs:["300HP","150NM"]
    },
    {
        src: "../public/images/NinjaH2R.jpg" ,
        name: "NINJA-H2R" ,
        cc: 998 ,
        isSold: "false", 
        quantity: 3 ,
        specs: ["370HP","230NM"]
    },
    {
        src: "../public/images/NinjaZX-10R.jpg" ,
        name: "NinjaZX-10R" ,
        cc: 1000,
        isSold: "true", 
        quantity: 6 ,
        specs: ["290HP","180NM"]
    },
    {
        src: "../public/images/S1000RR.jpg",
        name: "S1000RR", 
        cc: 1000,
        isSold: "true", 
        quantity: 5,
        specs: ["330HP","190NM"]
    },
    {
        src: "../public/images/Suzuki.jpg",
        name: "Hayabusa",
        cc: 1400,
        isSold: "true",
        quantity: 7,
        specs: ["350HP","200NM"]
    }
]

let hotelCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    title: "Ocean View Resort",
    description: "Sea-facing luxury stay",
    location: "Goa",
    pricePerNight: 6500,
    rating: 4.6,
    amenities: ["Pool", "WiFi", "Beach View"]
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    title: "Mountain Inn",
    description: "Peaceful stay in the hills",
    location: "Manali",
    pricePerNight: 4200,
    rating: 4.4,
    amenities: ["Heater", "Balcony", "WiFi"]
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    title: "City Palace Hotel",
    description: "Premium rooms in city center",
    location: "Bangalore",
    pricePerNight: 5800,
    rating: 4.5,
    amenities: ["Gym", "Parking", "Restaurant"]
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    title: "Royal Heritage",
    description: "Traditional luxury experience",
    location: "Jaipur",
    pricePerNight: 7200,
    rating: 4.7,
    amenities: ["Spa", "Pool", "Heritage View"]
  }
]; 
let movieCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    title: "Inception",
    description: "Mind-bending sci-fi",
    genre: ["Sci-Fi", "Thriller"],
    releaseYear: 2010,
    rating: 8.8,
    duration: "2h 28m"
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1517602302552-471fe67acf66",
    title: "Avengers",
    description: "Superhero action",
    genre: ["Action", "Fantasy"],
    releaseYear: 2012,
    rating: 8.0,
    duration: "2h 23m"
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505685296765-3a2736de412f",
    title: "Interstellar",
    description: "Space exploration drama",
    genre: ["Sci-Fi", "Drama"],
    releaseYear: 2014,
    rating: 8.6,
    duration: "2h 49m"
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4",
    title: "Joker",
    description: "Psychological thriller",
    genre: ["Crime", "Drama"],
    releaseYear: 2019,
    rating: 8.5,
    duration: "2h 2m"
  }
]; 
let productCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    title: "Smartphone",
    description: "128GB | 5G | AMOLED",
    brand: "Samsung",
    price: 28999,
    rating: 4.6,
    inStock: 29
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04",
    title: "Laptop",
    description: "16GB RAM | SSD",
    brand: "Dell",
    price: 68999,
    rating: 4.5,
    inStock: 42
  },
  {
    id: 3,
    imgSrc: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    title: "Headphones",
    description: "Noise Cancelling",
    brand: "Sony",
    price: 12999,
    rating: 4.4,
    inStock: 35
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f",
    title: "Smart Watch",
    description: "Fitness & Health Tracking",
    brand: "Apple",
    price: 41999,
    rating: 4.7,
    inStock: 19
  }
]; 
let foodCards = [
  {
    id: 1,
    imgSrc: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092",
    title: "Cheese Pizza",
    description: "Loaded with extra cheese",
    category: "Italian",
    price: 299,
    rating: 4.5,
    isVeg: true
  },
  {
    id: 2,
    imgSrc: "https://images.unsplash.com/photo-1550547660-d9450f859349",
    title: "Veg Burger",
    description: "Crispy patty with veggies",
    category: "American",
    price: 179,
    rating: 4.3,
    isVeg: true
  },
  {
    id: 3,
    imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFIENTSeyaVBUA5Yfh1HT8iJMWy1raKxxlJQ&s",
    title: "Chicken Biryani",
    description: "Spicy and flavorful",
    category: "Indian",
    price: 349,
    rating: 4.7,
    isVeg: false
  },
  {
    id: 4,
    imgSrc: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
    title: "Pasta",
    description: "Creamy white sauce pasta",
    category: "Italian",
    price: 259,
    rating: 4.4,
    isVeg: true
  }
]; 
export {bikesData,hotelCards,foodCards,productCards,movieCards}; 