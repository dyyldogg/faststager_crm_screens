// Mock data for the prototype

const areaCodes = {
  "254": "254", "626": "626", "281": "281", "512": "512", "415": "415", 
  "212": "212", "312": "312", "646": "646", "305": "305", "818": "818", 
  "505": "505", "570": "570", "812": "812", "407": "407"
};

const getFastStagerNumber = (clientPhone) => {
  const match = clientPhone.match(/\+1 \((\d{3})\)/);
  const areaCode = match ? match[1] : "512";
  return `+1 (${areaCode}) 555-0199`;
};

const randomImages = [
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m1909240444s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m1423424015s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m217461921s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m1950293034s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m1123054446s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m342801353s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m2592025451s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m3146408316s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m3445389004s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m3487251601s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m3572442768s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m3261674208s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m2176577834s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m3830804507s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m2609419321s-w2048_h1536.jpg",
  "http://ap.rdcpix.com/8c742177b2e07c98ee1576cd6e958cfel-m4279160508s-w2048_h1536.jpg"
];

const generateProperties = (count, city) => {
  const props = [];
  for(let i=0; i<count; i++) {
    props.push({
      id: Math.floor(100000 + Math.random() * 900000).toString(),
      address: `${Math.floor(Math.random() * 9999)} ${['Maple', 'Oak', 'Pine', 'Cedar', 'Main', 'Broadway'][Math.floor(Math.random()*6)]} St`,
      city: city,
      status: Math.random() > 0.5 ? "Active" : "Pending",
      dateAdded: new Date(Date.now() - Math.random() * 10000000000).toLocaleDateString(),
      images: [
        { url: randomImages[Math.floor(Math.random() * randomImages.length)], type: "Living Room", aiType: "Modern Minimalist" },
        { url: randomImages[Math.floor(Math.random() * randomImages.length)], type: "Kitchen", aiType: "Farmhouse Chic" },
        { url: randomImages[Math.floor(Math.random() * randomImages.length)], type: "Bedroom", aiType: "Cozy Contemporary" }
      ]
    });
  }
  return props;
};

const generateTransactions = (count, city) => {
  const txs = [];
  const statuses = ["Sold", "Leased", "Sold"];
  for(let i=0; i<count; i++) {
    txs.push({
      id: `tx-${i}`,
      address: `${Math.floor(Math.random() * 9999)} ${['Elm', 'Washington', 'Lake', 'Hill', 'Sunset'][Math.floor(Math.random()*5)]} Blvd`,
      city: city,
      price: `$${Math.floor(200 + Math.random() * 800)}k`,
      date: new Date(Date.now() - Math.random() * 63072000000).toLocaleDateString(), // past 2 years
      status: statuses[Math.floor(Math.random() * statuses.length)],
      realtorLink: "#"
    });
  }
  return txs.sort((a, b) => new Date(b.date) - new Date(a.date));
};

const extraNames = [
  "James McGill", "Kim Wexler", "Gustavo Fring", "Mike Ehrmantraut", "Jesse Pinkman",
  "Hank Schrader", "Skyler White", "Marie Schrader", "Tuco Salamanca", "Lalo Salamanca",
  "Nacho Varga", "Howard Hamlin", "Chuck McGill", "Clifford Main", "Rich Schweikart",
  "Kevin Wachtell", "Paige Novick", "Bill Oakley", "Suzanne Ericsen", "Francesca Liddy",
  "Huell Babineaux", "Kuby", "Badger", "Skinny Pete", "Combo"
];

const moreConversations = extraNames.map((name, index) => {
  const id = 100 + index;
  const phone = `+1 (505) 555-${1000 + index}`;
  const status = index % 3 === 0 ? "active_customer" : (index % 3 === 1 ? "lead" : "closed");
  const city = "Albuquerque";
  return {
    id: id,
    customer: {
      id: `c${id}`,
      name: name.split(' ')[0],
      lastName: name.split(' ')[1],
      fullName: name,
      email: `${name.toLowerCase().replace(' ', '.')}@example.com`,
      phone: phone,
      initials: name.split(' ').map(n => n[0]).join(''),
      status: status,
      type: "known",
      avatarColor: `bg-${['blue', 'green', 'red', 'yellow', 'purple', 'pink', 'indigo'][index % 7]}-${(index % 3 + 5) * 100}`,
      summary: {
        location: `${city}, NM`,
        brokerage: "ABQ Realty",
        avgPrice: "$250k",
        listingCount: Math.floor(Math.random() * 10),
        notes: "Generated filler conversation.",
        dealSize: "Medium",
        avgDealSize: "$200",
        dealsThisYear: Math.floor(Math.random() * 5),
        dealsLastYear: Math.floor(Math.random() * 5),
        volume: "Medium",
        gender: "Unknown",
        pastInteractions: Math.floor(Math.random() * 20),
        priorDeals: Math.floor(Math.random() * 5),
        subscriptions: Math.random() > 0.5 ? "Pro Plan" : "None",
        opportunityScore: Math.floor(Math.random() * 100),
        pastTransactions: generateTransactions(Math.floor(Math.random() * 3), city)
      },
      properties: generateProperties(Math.floor(Math.random() * 3), city)
    },
    status: index % 4 === 0 ? "open" : (index % 4 === 1 ? "in_progress" : "closed"),
    lastMessage: "Just checking in on the status...",
    timestamp: "Last Week",
    unread: index % 5 === 0,
    fsNumber: getFastStagerNumber(phone),
    messages: []
  };
});

export const conversations = [
  {
    id: 1,
    customer: {
      id: "c1",
      name: "Denise",
      lastName: "Richards",
      fullName: "Denise Richards",
      email: "denise.r@exprealty.com",
      phone: "+1 (254) 681-0282",
      initials: "D",
      status: "active_customer",
      type: "known",
      avatarColor: "bg-gray-500",
      summary: {
        location: "Houston, TX",
        brokerage: "Exp Realty",
        avgPrice: "$350k",
        listingCount: 12,
        notes: "High volume agent, prefers text over email.",
        dealSize: "Medium",
        avgDealSize: "$185",
        dealsThisYear: 12,
        dealsLastYear: 8,
        volume: "High",
        gender: "Female",
        pastInteractions: 45,
        priorDeals: 20,
        subscriptions: "Pro Plan",
        opportunityScore: 92,
        pastTransactions: generateTransactions(5, "Houston")
      },
      properties: generateProperties(3, "Houston")
    },
    status: "in_progress",
    lastMessage: "I sent it to dzehr59@gmail.com",
    timestamp: "10:37 AM",
    unread: false,
    fsNumber: getFastStagerNumber("+1 (254) 681-0282"),
    messages: [
      {
        id: "m1",
        direction: "incoming",
        body: "Note: Your order is now in our pending queue. It moves to our staging queue once order is placed...",
        timestamp: "9:10 AM"
      },
      {
        id: "m2",
        direction: "outgoing",
        body: "I noticed your order is still pending. Just a heads up that if it stays pending for 24 hours...",
        timestamp: "9:13 AM"
      },
      {
        id: "m3",
        direction: "outgoing",
        body: "Got the order confirmation. Your photos are in the queue now.",
        timestamp: "10:37 AM"
      },
      {
        id: "m4",
        direction: "incoming",
        body: "I got your photos now and just sent them to your email. If you don't see them...",
        timestamp: "5:27 PM"
      }
    ]
  },
  {
      id: 99,
      customer: {
          id: "c99",
          name: "Unknown",
          lastName: "",
          fullName: "Unknown",
          email: "",
          phone: "+1 (407) 555-9072",
          initials: "?",
          status: "lead",
          type: "unknown",
          avatarColor: "bg-gray-400",
          summary: {
            location: "Orlando, FL",
            brokerage: "Unknown",
            avgPrice: "?",
            listingCount: 0,
            notes: "New inquiry from Zillow.",
            dealSize: "Unknown",
            avgDealSize: "$0",
            dealsThisYear: 0,
            dealsLastYear: 0,
            volume: "New",
            gender: "Unknown",
            pastInteractions: 0,
            priorDeals: 0,
            subscriptions: "None",
            opportunityScore: 20,
            pastTransactions: []
          },
          properties: []
      },
      status: "open",
      lastMessage: "Hi, do you stage condos?",
      timestamp: "11:00 AM",
      unread: true,
      fsNumber: getFastStagerNumber("+1 (407) 555-9072"),
      messages: [
        {
           id: "m1",
           direction: "incoming",
           body: "Hi, do you stage condos? I have a unit in Orlando.",
           timestamp: "11:00 AM"
        }
      ]
  },
  {
    id: 2,
    customer: {
      id: "c2",
      name: "Rick",
      lastName: "Land",
      fullName: "Rick Land",
      email: "rick.land@compass.com",
      phone: "+1 (626) 325-0897",
      initials: "RL",
      status: "active_customer",
      type: "known",
      avatarColor: "bg-blue-600",
      summary: {
        location: "Los Angeles, CA",
        brokerage: "Compass",
        avgPrice: "$1.2M",
        listingCount: 3,
        notes: "Needs luxury staging style usually.",
        dealSize: "High",
        avgDealSize: "$250",
        dealsThisYear: 2,
        dealsLastYear: 0,
        volume: "Low",
        gender: "Male",
        pastInteractions: 8,
        priorDeals: 2,
        subscriptions: "None",
        opportunityScore: 75,
        pastTransactions: generateTransactions(2, "Los Angeles")
      },
      properties: generateProperties(1, "Los Angeles")
    },
    status: "closed",
    lastMessage: "Hey Dylan, See below from seller. He is unhappy...",
    timestamp: "Yesterday",
    unread: true,
    fsNumber: getFastStagerNumber("+1 (626) 325-0897"),
    messages: [
      {
        id: "m1",
        direction: "incoming",
        body: "Hey Dylan, See below from seller. He is unhappy with the patio staging.",
        timestamp: "Yesterday"
      }
    ]
  },
  {
    id: 3,
    customer: {
      id: "c3",
      name: "Yvonne",
      lastName: "Luna",
      fullName: "Yvonne Luna",
      email: "yvonne.luna@kw.com",
      phone: "+1 (281) 935-8048",
      initials: "YL",
      status: "open",
      type: "known",
      avatarColor: "bg-green-600",
      summary: {
        location: "Austin, TX",
        brokerage: "Keller Williams",
        avgPrice: "$450k",
        listingCount: 8,
        notes: "New lead.",
        dealSize: "Medium",
        avgDealSize: "$150",
        dealsThisYear: 0,
        dealsLastYear: 0,
        volume: "Medium",
        gender: "Female",
        pastInteractions: 3,
        priorDeals: 0,
        subscriptions: "None",
        opportunityScore: 60,
        pastTransactions: []
      },
      properties: []
    },
    status: "open",
    lastMessage: "Hello thanks! Photos in order Main entrance...",
    timestamp: "Yesterday",
    unread: false,
    fsNumber: getFastStagerNumber("+1 (281) 935-8048"),
    messages: []
  },
  {
    id: 15,
    customer: {
        id: "c15",
        name: "Walter",
        lastName: "White",
        fullName: "Walter White",
        email: "heisenberg@savewalterwhite.com",
        phone: "+1 (505) 555-1234",
        initials: "WW",
        status: "closed",
        type: "known",
        avatarColor: "bg-green-700",
        summary: {
            location: "Albuquerque, NM",
            brokerage: "Self-Employed",
            avgPrice: "$150k",
            listingCount: 1,
            notes: "Needs to stage a car wash.",
            dealSize: "Cash Only",
            avgDealSize: "$500",
            dealsThisYear: 1,
            dealsLastYear: 0,
            volume: "Variable",
            gender: "Male",
            pastInteractions: 2,
            priorDeals: 1,
            subscriptions: "None",
            opportunityScore: 99,
            pastTransactions: generateTransactions(1, "Albuquerque")
        },
        properties: generateProperties(2, "Albuquerque")
    },
    status: "closed",
    lastMessage: "I am the one who stages.",
    timestamp: "Wed",
    unread: false,
    fsNumber: getFastStagerNumber("+1 (505) 555-1234"),
    messages: []
  },
  {
      id: 16,
      customer: {
          id: "c16",
          name: "Saul",
          lastName: "Goodman",
          fullName: "Saul Goodman",
          email: "saul@bettercallsaul.com",
          phone: "+1 (505) 555-5000",
          initials: "SG",
          status: "active_customer",
          type: "known",
          avatarColor: "bg-yellow-500",
          summary: {
              location: "Albuquerque, NM",
              brokerage: "Saul Goodman Associates",
              avgPrice: "$300k",
              listingCount: 15,
              notes: "Will sue if the photos are late.",
              dealSize: "Medium",
              avgDealSize: "$200",
              dealsThisYear: 15,
              dealsLastYear: 25,
              volume: "High",
              gender: "Male",
              pastInteractions: 120,
              priorDeals: 40,
              subscriptions: "Enterprise",
              opportunityScore: 88,
              pastTransactions: generateTransactions(10, "Albuquerque")
          },
          properties: generateProperties(5, "Albuquerque")
      },
      status: "open",
      lastMessage: "Better Call FastStager! I need 5 more.",
      timestamp: "Wed",
      unread: true,
      fsNumber: getFastStagerNumber("+1 (505) 555-5000"),
      messages: []
  },
  {
      id: 17,
      customer: {
          id: "c17",
          name: "Tony",
          lastName: "Soprano",
          fullName: "Tony Soprano",
          email: "waste.management@soprano.com",
          phone: "+1 (201) 555-0123",
          initials: "TS",
          status: "active_customer",
          type: "known",
          avatarColor: "bg-slate-800",
          summary: {
              location: "Newark, NJ",
              brokerage: "Barone Sanitation",
              avgPrice: "$850k",
              listingCount: 4,
              notes: "Prefers meetings at Satriale's.",
              dealSize: "Large",
              avgDealSize: "$400",
              dealsThisYear: 4,
              dealsLastYear: 6,
              volume: "Medium",
              gender: "Male",
              pastInteractions: 12,
              priorDeals: 10,
              subscriptions: "Enterprise",
              opportunityScore: 85,
              pastTransactions: generateTransactions(3, "Newark")
          },
          properties: generateProperties(2, "Newark")
      },
      status: "in_progress",
      lastMessage: "We got a problem with the ducks in the pool staging.",
      timestamp: "Tue",
      unread: true,
      fsNumber: getFastStagerNumber("+1 (201) 555-0123"),
      messages: []
  },
  {
      id: 18,
      customer: {
          id: "c18",
          name: "Carmela",
          lastName: "Soprano",
          fullName: "Carmela Soprano",
          email: "carmela@spechouse.com",
          phone: "+1 (201) 555-0124",
          initials: "CS",
          status: "lead",
          type: "known",
          avatarColor: "bg-pink-700",
          summary: {
              location: "North Caldwell, NJ",
              brokerage: "Independent",
              avgPrice: "$1.2M",
              listingCount: 1,
              notes: "Working on a spec house. Very particular.",
              dealSize: "High",
              avgDealSize: "$600",
              dealsThisYear: 0,
              dealsLastYear: 0,
              volume: "Low",
              gender: "Female",
              pastInteractions: 5,
              priorDeals: 0,
              subscriptions: "None",
              opportunityScore: 70,
              pastTransactions: []
          },
          properties: []
      },
      status: "open",
      lastMessage: "Can you make the furniture look more... traditional?",
      timestamp: "Tue",
      unread: false,
      fsNumber: getFastStagerNumber("+1 (201) 555-0124"),
      messages: []
  },
  {
      id: 19,
      customer: {
          id: "c19",
          name: "Marty",
          lastName: "Byrde",
          fullName: "Marty Byrde",
          email: "m.byrde@lakesiderealty.com",
          phone: "+1 (573) 555-0199",
          initials: "MB",
          status: "active_customer",
          type: "known",
          avatarColor: "bg-blue-900",
          summary: {
              location: "Osage Beach, MO",
              brokerage: "Lakeside Realty",
              avgPrice: "$450k",
              listingCount: 25,
              notes: "Needs to move properties fast. Cash offers.",
              dealSize: "Varied",
              avgDealSize: "$300",
              dealsThisYear: 25,
              dealsLastYear: 15,
              volume: "High",
              gender: "Male",
              pastInteractions: 60,
              priorDeals: 40,
              subscriptions: "Pro Plan",
              opportunityScore: 95,
              pastTransactions: generateTransactions(8, "Osage Beach")
          },
          properties: generateProperties(6, "Osage Beach")
      },
      status: "closed",
      lastMessage: "Thanks. The casino staging looks great.",
      timestamp: "Mon",
      unread: false,
      fsNumber: getFastStagerNumber("+1 (573) 555-0199"),
      messages: []
  },
  {
      id: 20,
      customer: {
          id: "c20",
          name: "Ruth",
          lastName: "Langmore",
          fullName: "Ruth Langmore",
          email: "ruth@langmore.com",
          phone: "+1 (573) 555-0200",
          initials: "RL",
          status: "lead",
          type: "known",
          avatarColor: "bg-yellow-600",
          summary: {
              location: "Osage Beach, MO",
              brokerage: "Langmore Properties",
              avgPrice: "$150k",
              listingCount: 2,
              notes: "Don't waste her time.",
              dealSize: "Small",
              avgDealSize: "$100",
              dealsThisYear: 0,
              dealsLastYear: 0,
              volume: "Low",
              gender: "Female",
              pastInteractions: 2,
              priorDeals: 0,
              subscriptions: "None",
              opportunityScore: 40,
              pastTransactions: []
          },
          properties: []
      },
      status: "open",
      lastMessage: "How much for 3 rooms? And be quick about it.",
      timestamp: "Mon",
      unread: true,
      fsNumber: getFastStagerNumber("+1 (573) 555-0200"),
      messages: []
  },
  ...moreConversations
];
