// Sample data for Furnisure Rentals - Dubai UAE

export const furnitureCatalog = {
  livingRoom: [
    {
      id: "LR001",
      name: "Modern L-Shape Sofa",
      category: "Living Room",
      style: "Modern",
      color: "Grey",
      monthlyRate: "AED 450",
      description: "Comfortable 6-seater L-shape sofa with cushions"
    },
    {
      id: "LR002",
      name: "Classic Coffee Table",
      category: "Living Room",
      style: "Contemporary",
      color: "Walnut",
      monthlyRate: "AED 120",
      description: "Elegant wooden coffee table with storage"
    },
    {
      id: "LR003",
      name: "TV Unit with Storage",
      category: "Living Room",
      style: "Modern",
      color: "White",
      monthlyRate: "AED 200",
      description: "Wall-mounted TV unit with shelving"
    }
  ],
  bedroom: [
    {
      id: "BR001",
      name: "King Size Bed with Mattress",
      category: "Bedroom",
      style: "Contemporary",
      color: "Dark Wood",
      monthlyRate: "AED 550",
      description: "Premium king bed with orthopedic mattress"
    },
    {
      id: "BR002",
      name: "Wardrobe 3-Door",
      category: "Bedroom",
      style: "Modern",
      color: "White Gloss",
      monthlyRate: "AED 300",
      description: "Spacious wardrobe with mirror"
    }
  ],
  dining: [
    {
      id: "DN001",
      name: "6-Seater Dining Set",
      category: "Dining",
      style: "Classic",
      color: "Brown",
      monthlyRate: "AED 400",
      description: "Wooden dining table with 6 chairs"
    }
  ],
  office: [
    {
      id: "OF001",
      name: "Executive Desk",
      category: "Office",
      style: "Professional",
      color: "Dark Oak",
      monthlyRate: "AED 350",
      description: "Large desk with drawers and cable management"
    },
    {
      id: "OF002",
      name: "Ergonomic Office Chair",
      category: "Office",
      style: "Modern",
      color: "Black",
      monthlyRate: "AED 180",
      description: "Adjustable chair with lumbar support"
    }
  ],
  event: [
    {
      id: "EV001",
      name: "Chiavari Chairs",
      category: "Event Seating",
      style: "Elegant",
      color: "Gold",
      pricePerUnit: "AED 25 per chair",
      description: "Classic wedding and event chairs"
    },
    {
      id: "EV002",
      name: "Round Banquet Tables",
      category: "Event Tables",
      style: "Formal",
      color: "White",
      pricePerUnit: "AED 80 per table",
      description: "150cm diameter, seats 8-10 guests"
    },
    {
      id: "EV003",
      name: "Cocktail High Tables",
      category: "Event Tables",
      style: "Modern",
      color: "Black",
      pricePerUnit: "AED 60 per table",
      description: "Standing height cocktail tables"
    }
  ]
};

export const rentalPackages = {
  longTerm: [
    {
      name: "Studio Starter Package",
      duration: "3-12 months",
      price: "AED 1,200/month",
      includes: ["Sofa", "Coffee Table", "Bed with Mattress", "Wardrobe", "Dining Table for 2"]
    },
    {
      name: "1-Bedroom Comfort Package",
      duration: "3-12 months",
      price: "AED 2,200/month",
      includes: ["Living Room Set", "Bedroom Set", "Dining Set for 4", "TV Unit"]
    },
    {
      name: "Office Executive Package",
      duration: "3-12 months",
      price: "AED 1,800/month",
      includes: ["3 Executive Desks", "6 Office Chairs", "Meeting Table", "Storage Cabinets"]
    }
  ],
  event: [
    {
      name: "Wedding Basic Package",
      guestCount: "100 guests",
      price: "AED 6,500",
      includes: ["100 Chiavari Chairs", "10 Round Tables", "Table Linens", "Setup & Delivery"]
    },
    {
      name: "Corporate Event Package",
      guestCount: "50 guests",
      price: "AED 3,200",
      includes: ["50 Chairs", "Conference Tables", "Podium", "Setup & Delivery"]
    }
  ]
};

export const deliveryAreas = [
  "Dubai Marina",
  "Downtown Dubai",
  "Business Bay",
  "JLT (Jumeirah Lake Towers)",
  "JBR (Jumeirah Beach Residence)",
  "Palm Jumeirah",
  "Arabian Ranches",
  "Dubai Sports City",
  "Motor City",
  "Abu Dhabi",
  "Sharjah",
  "Ajman"
];

export const sampleCustomers = [
  {
    name: "Ahmed Hassan",
    phone: "+971 50 123 4567",
    email: "ahmed.hassan@example.ae",
    rentalType: "Long-term",
    propertyType: "2-Bedroom Apartment",
    location: "Dubai Marina",
    duration: "6 months",
    budget: "AED 2,500/month"
  },
  {
    name: "Sarah Mohammed",
    phone: "+971 55 987 6543",
    email: "sarah.m@example.ae",
    rentalType: "Event",
    eventType: "Wedding",
    eventDate: "15th March 2025",
    venue: "JW Marriott Marquis Dubai",
    guests: 150
  }
];


