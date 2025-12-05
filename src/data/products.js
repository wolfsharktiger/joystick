export const products = [
    // --- USER SUPPLIED IMAGES (RESOLVED) ---

    // 1. Woman in black blazer (Classic/Luxury)
    {
        id: "Ks6wd1Zyf1o",
        title: "Midnight Blazer",
        tagline: "Golden Hour Elegance",
        price: "$450",
        image: "https://images.unsplash.com/photo-1616837874254-8d5aaa63e273?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.6, // Expensive
        yWeight: -0.7 // Classic
    },
    // 2. Floral pumps (Creative/Luxury)
    {
        id: "E-0ON3VGrBc",
        title: "Floral Fantasy Pumps",
        tagline: "Bloom with Every Step",
        price: "$320",
        image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.7, // Expensive
        yWeight: 0.6  // Creative
    },
    // 3. LV Lipstick (Classic/Affordable-ish Luxury entry)
    {
        id: "wvnsD6ik-hk",
        title: "Rouge Signature",
        tagline: "Iconic Crimson",
        price: "$55",
        image: "https://images.unsplash.com/photo-1523374488371-bf3bafcf86bb?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.2, // Mid
        yWeight: -0.8 // Classic
    },
    // 4. Hippie Sunglasses (Creative/Affordable)
    {
        id: "1-nx1QR5dTE",
        title: "Retro Sunnies",
        tagline: "Golden Era Vibes",
        price: "$25",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.8, // Affordable
        yWeight: 0.7   // Creative
    },
    // 5. Banana on paper bag (Creative/Affordable - Pop Art)
    {
        id: "XMc1jdoAeD8",
        title: "Pop Banana",
        tagline: "Art is Routine",
        price: "$15",
        image: "https://images.unsplash.com/photo-1630396800866-5c357942f75b?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.9, // Very Affordable
        yWeight: 0.9   // Creative/Weird
    },
    // 6. Red/Yellow flowers in vase (Classic/Affordable)
    {
        id: "5TbhW1YFWuU",
        title: "Ceramic Bloom",
        tagline: "Earthen Home",
        price: "$85",
        image: "https://images.unsplash.com/photo-1624423851299-12f0202cf46c?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.2, // Mid-Low
        yWeight: -0.6  // Classic
    },
    // 7. Polka dot shirt (Classic/Affordable)
    {
        id: "cZrKsE7IkWk",
        title: "Dot Essential",
        tagline: "Playful Patterns",
        price: "$40",
        image: "https://images.unsplash.com/photo-1589988576838-0676b2ff398e?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.6, // Affordable
        yWeight: -0.8  // Classic
    },
    // 8. Black slip ons (Classic/Mid)
    {
        id: "QHOp95V_zqQ",
        title: "Noir Slip-On",
        tagline: "Effortless Glide",
        price: "$120",
        image: "https://images.unsplash.com/photo-1615979474401-8a6a344de5bd?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.1,  // Mid
        yWeight: -0.9  // Classic
    },
    // 9. Orange hat (Creative/Mid)
    {
        id: "WYZhUYz_tAU",
        title: "Tangerine Brim",
        tagline: "Bold Contrast",
        price: "$75",
        image: "https://images.unsplash.com/photo-1625646737333-deac02d4cd9b?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.3, // Mid-Low
        yWeight: 0.5   // Creative
    },
    // 10. Brown lace up shoes (Classic/Expensive)
    {
        id: "4lf8mVuZESQ",
        title: "Oxford Heritage",
        tagline: "Timeless Leather",
        price: "$250",
        image: "https://images.unsplash.com/photo-1550998358-08b4f83dc345?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.5,  // Expensive
        yWeight: -0.9  // Classic
    },
    // 11. Dog in shirt (Creative/Affordable)
    {
        id: "mpXYZkv9rLQ",
        title: "Canine Couture",
        tagline: "Paws & Reflect",
        price: "$35",
        image: "https://images.unsplash.com/photo-1733674675388-10d0fc14f7ba?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.5, // Affordable
        yWeight: 0.8   // Creative
    },
    // 12. Adidas Sneakers (Creative/Mid)
    {
        id: "Hh8Gx8Uy6CA",
        title: "Street Trainer",
        tagline: "Urban Motion",
        price: "$110",
        image: "https://images.unsplash.com/photo-1624006389438-c03488175975?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.1, // Mid
        yWeight: 0.4   // Creative
    },
    // 13. Tote Bag (Classic/Luxury)
    {
        id: "Q8WkGgMR-Kg",
        title: "Heritage Tote",
        tagline: "Carry Everything",
        price: "$390",
        image: "https://images.unsplash.com/photo-1587845663811-586aecd59be9?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.6, // Expensive
        yWeight: -0.8 // Classic
    },
    // 14. Chanel No 5 (Classic/Luxury)
    {
        id: "OOXYSI2c9PY",
        title: "Essence No. 5",
        tagline: "Liquid Gold",
        price: "$150",
        image: "https://images.unsplash.com/photo-1631701518854-3bee63672115?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.5, // Expensive
        yWeight: -0.9 // Classic
    },
    // 15. Silver Watch/Bracelet (Classic/Luxury)
    {
        id: "EMzhgIxjPgI",
        title: "Silver Chrono",
        tagline: "Time is Luxury",
        price: "$450",
        image: "https://images.unsplash.com/photo-1621341103818-01dada8c6ef8?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.7, // Expensive
        yWeight: -0.8 // Classic
    },
    // 16. Yellow Hoodie (Creative/Affordable)
    {
        id: "MJO4z7z-uQY",
        title: "Yellow Haze",
        tagline: "Street Comfort",
        price: "$80",
        image: "https://images.unsplash.com/photo-1586038693164-cb7ee3fb8e2c?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.3, // Affordable
        yWeight: 0.5   // Creative
    },
    // 17. Handbag & Black Shirt (Classic/Mid)
    {
        id: "N2058Yn7BRo",
        title: "City Wanderer",
        tagline: "Daily Driver",
        price: "$180",
        image: "https://images.unsplash.com/photo-1760624294469-550753ec203a?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.2, // Mid
        yWeight: -0.5 // Classic
    },
    // 18. Face Paint (Creative/Luxury/Art)
    {
        id: "qMi4L1sCcM8",
        title: "Avant-Garde Face",
        tagline: "Living Art",
        price: "$950",
        image: "https://images.unsplash.com/photo-1678043665925-18c456a7000d?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.9, // Extravagant
        yWeight: 1.0  // Creative
    },
    // 19. Floral Handbag (Creative/Expensive)
    {
        id: "ooj5VfXq5o8",
        title: "Botanical Satchel",
        tagline: "Nature's Pattern",
        price: "$280",
        image: "https://images.unsplash.com/photo-1591561954555-607968c989ab?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.4, // Mid-High
        yWeight: 0.6  // Creative
    },
    // 20. Lamp/Picture (Classic/Mid)
    {
        id: "rbbUG5fR9pM",
        title: "Modernist Lamp",
        tagline: "Illuminate Space",
        price: "$220",
        image: "https://images.unsplash.com/photo-1654707632949-b01c786ac73f?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.3, // Mid
        yWeight: -0.4 // Classic
    },
    // 21. Surfboard (Creative/Expensive)
    {
        id: "JIHm_hrK-FI",
        title: "Surf Soul",
        tagline: "Ride the Wave",
        price: "$600",
        image: "https://images.unsplash.com/photo-1631800438284-108d00e799ee?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.5, // Expensive
        yWeight: 0.5  // Creative
    },
    // 22. Woman in Hat (Classic/Affordable)
    {
        id: "AFrqidXJdOg",
        title: "Summer Brim",
        tagline: "Shade in Style",
        price: "$45",
        image: "https://images.unsplash.com/photo-1715436279974-68c3dc65b19d?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.6, // Affordable
        yWeight: -0.3  // Classic
    },
    // 23. Snake Bracelet (Creative/Expensive)
    {
        id: "hm4wlYznE-s",
        title: "Serpent Bangle",
        tagline: "Dangerous Curves",
        price: "$380",
        image: "https://images.unsplash.com/photo-1705326452395-1d35e6add570?auto=format&fit=crop&q=80&w=800",
        xWeight: 0.6, // Expensive
        yWeight: 0.8  // Creative
    },
    // 24. Textile (Creative/Mid)
    {
        id: "ATacbkIlw9U",
        title: "Teal Texture",
        tagline: "Woven Dreams",
        price: "$90",
        image: "https://images.unsplash.com/photo-1536992027060-32d4501c1243?auto=format&fit=crop&q=80&w=800",
        xWeight: -0.2, // Mid
        yWeight: 0.3   // Creative
    }
];
