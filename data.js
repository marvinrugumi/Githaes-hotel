const HOTELS = [
  {
    id: "h1",
    name: "Harbour House",
    city: "Lisbon",
    stars: 4,
    description: "Waterfront boutique hotel with panoramic views of the Tagus River.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Double Room",
        cap: 2,
        price: 120,
        qty: 3,
        amenities: ["Free Wi-Fi", "Air Conditioning", "City View"],
        image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Family Suite",
        cap: 4,
        price: 210,
        qty: 1,
        amenities: ["Free Wi-Fi", "River Balcony", "Kitchenette", "Breakfast Included"],
        image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  {
    id: "h2",
    name: "Kamo Ryokan",
    city: "Kyoto",
    stars: 5,
    description: "Traditional Japanese inn featuring tatami rooms and private zen gardens.",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Tatami Room",
        cap: 3,
        price: 260,
        qty: 2,
        amenities: ["Free Wi-Fi", "Tea Ceremony Set", "Garden View"],
        image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Garden Suite",
        cap: 4,
        price: 410,
        qty: 1,
        amenities: ["Private Onsen", "Kaiseki Dinner", "Zen Courtyard", "Free Wi-Fi"],
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  {
    id: "h3",
    name: "Table Bay Lodge",
    city: "Cape Town",
    stars: 4,
    description: "Modern coastal lodge steps away from beaches and Table Mountain trails.",
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Sea-View Double",
        cap: 2,
        price: 150,
        qty: 2,
        amenities: ["Ocean View", "Free Wi-Fi", "Espresso Bar"],
        image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=300&q=80"
      },
      {
        id: "r2",
        type: "Family Room",
        cap: 4,
        price: 230,
        qty: 1,
        amenities: ["Pool Access", "Free Parking", "Breakfast Included", "Free Wi-Fi"],
        image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=300&q=80"
      }
    ]
  },
  {
    id: "h4",
    name: "Alfama Corner Inn",
    city: "Lisbon",
    stars: 3,
    description: "Cozy historic guesthouse tucked inside Lisbon's oldest hillside neighborhood.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
    rooms: [
      {
        id: "r1",
        type: "Standard Queen",
        cap: 2,
        price: 95,
        qty: 4,
        amenities: ["Free Wi-Fi", "Soundproofing", "Rain Shower"],
        image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=300&q=80"
      }
    ]
  }
];
