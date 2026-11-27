export const SITE = {
  name: "PAHADI SUKOON",
  subtitle: "A FRAME COTTAGE",
  tagline: "Escape the Noise. Embrace the Mountains.",
  phone: "+91 6230201555",
  email: "Pahadisukoon@gmail.com",
  address: "Village Heeru, Po, near Triund Camp, McLeod Ganj, Dharamshala, Himachal Pradesh 176219, India",
  shortAddress: "Village Heeru, McLeod Ganj, Dharamshala, HP 176219",
  location: "McLeod Ganj, Dharamshala",
  mapLat: 32.236432,
  mapLng: 76.329654,
  whatsapp: "916230201555",
  instagram: "https://instagram.com/pahadisukoon",
  facebook: "https://facebook.com/pahadisukoon",
  bookingUrl: "https://pahadisukoon.pripgo.com/",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#cottages" },
  { label: "Gallery", href: "#gallery" },
  { label: "Amenities", href: "#amenities" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export const HERO_FEATURES = [
  { icon: "mountain", title: "Mountain View", desc: "Panoramic Dhauladhar views from your private balcony" },
  { icon: "shield", title: "Private Stay", desc: "Exclusive A-frame cottage with complete privacy" },
  { icon: "breakfast", title: "Buffet Breakfast", desc: "Complimentary buffet breakfast every morning" },
  { icon: "star", title: "Eco Cottages", desc: "8 eco A-frame cottages with river and mountain views" },
];

export const COTTAGES = [
  {
    id: 1,
    title: "Mountain View Eco A-Frame Cottage",
    roomTypeId: 22442,
    description:
      "Eco A-frame cottage with sweeping mountain views, private balcony, and modern comforts — ideal for a peaceful Himalayan escape near McLeod Ganj.",
    guests: 4,
    beds: 2,
    units: 4,
    area: "Eco A-Frame",
    badge: "Mountain View",
    image: "cottage1",
    featured: true,
    bookingUrl: SITE.bookingUrl,
  },
  {
    id: 2,
    title: "River View Eco A-Frame Cottage",
    roomTypeId: 22969,
    description:
      "Wake up to the sound of the river in this eco A-frame cottage with private balcony, ensuite bathroom, and warm wooden interiors.",
    guests: 4,
    beds: 2,
    units: 4,
    area: "Eco A-Frame",
    badge: "River View",
    image: "cottage2",
    featured: false,
    bookingUrl: SITE.bookingUrl,
  },
  {
    id: 3,
    title: "Luxury River & Mountain View Cottage",
    description:
      "Premium cottage experience with both river and mountain vistas — spacious interiors, loft sleeping, and thoughtful eco-luxury finishes.",
    guests: 4,
    beds: 2,
    area: "Luxury Cottage",
    badge: "Luxury",
    image: "cottage3",
    featured: true,
    bookingUrl: SITE.bookingUrl,
  },
  {
    id: 4,
    title: "Premium Mountain View Cottage",
    description:
      "Elevated mountain-view cottage with refined comforts, private balcony, work desk, and panoramic Dhauladhar scenery.",
    guests: 4,
    beds: 2,
    area: "Premium Cottage",
    badge: "Premium",
    image: "cottage4",
    featured: false,
    bookingUrl: SITE.bookingUrl,
  },
];

export const AMENITIES = [
  { icon: "wifi", label: "Free WiFi" },
  { icon: "shuttle", label: "Airport Shuttle" },
  { icon: "service", label: "Room Service" },
  { icon: "parking", label: "Free Parking" },
  { icon: "family", label: "Family Rooms" },
  { icon: "breakfast", label: "Complimentary Buffet Breakfast" },
  { icon: "garden", label: "Garden" },
  { icon: "restaurant", label: "On-site Restaurant" },
  { icon: "balcony", label: "Private Balcony" },
];

export const EXPERIENCES = [
  { title: "Triund Trek", desc: "World-famous trek starting near Triund Camp — breathtaking views of the Dhauladhar range.", image: "adventure", duration: "4-6 hours" },
  { title: "Bhagsu Nature Walk", desc: "Peaceful forest trails through Bhagsunag with waterfalls and mountain vistas.", image: "natureWalk", duration: "2 hours" },
  { title: "Photography", desc: "Capture golden hour magic over McLeod Ganj and the Dhauladhar mountains.", image: "photography", duration: "3 hours" },
  { title: "McLeod Ganj Explore", desc: "Discover Tibetan culture, monasteries, and cafes in the heart of Little Lhasa.", image: "camping", duration: "Half day" },
  { title: "Sunrise Views", desc: "Wake up to stunning sunrise views from your private A-frame balcony.", image: "sunrise", duration: "Morning" },
  { title: "Bonfire Evenings", desc: "Cozy evenings under the stars with warm mountain hospitality.", image: "bonfire", duration: "Evening" },
  { title: "Local Cuisine", desc: "Enjoy complimentary buffet breakfast and authentic Himachali dishes at our on-site restaurant.", image: "localFood", duration: "Dining" },
];

export const TESTIMONIALS = [
  {
    name: "Priya Sharma",
    location: "Mumbai, India",
    rating: 5,
    text: "A beautiful A-frame cottage near McLeod Ganj. The family room was spacious, the balcony views were stunning, and the buffet breakfast was delightful.",
    image: 0,
  },
  {
    name: "James Mitchell",
    location: "London, UK",
    rating: 5,
    text: "Perfect base for exploring Dharamshala. Private balcony, clean room, free parking, and walking distance to Triund trek starting point.",
    image: 1,
  },
  {
    name: "Ananya Reddy",
    location: "Bangalore, India",
    rating: 5,
    text: "Loved the A-frame design with loft bedroom. Work desk, TV, and hot water — everything we needed for a comfortable family mountain getaway.",
    image: 2,
  },
  {
    name: "David Chen",
    location: "Singapore",
    rating: 5,
    text: "Peaceful location in Village Heeru, yet close to McLeod Ganj. The garden and mountain views made our stay truly memorable.",
    image: 3,
  },
];

export const FAQS = [
  {
    question: "What is the check-in and check-out time?",
    answer: "Check-in is from 1:00 PM to 11:00 PM and check-out is by 11:00 AM.",
  },
  {
    question: "What room types are available?",
    answer:
      "We offer Mountain View Eco A-Frame Cottages (4), River View Eco A-Frame Cottages (4), Luxury River & Mountain View Cottages, and Premium Mountain View Cottages — with a total guest capacity of 32.",
  },
  {
    question: "How do I reach Pahadi Sukoon?",
    answer:
      "We are located at Village Heeru, near Triund Camp, McLeod Ganj, Dharamshala (HP 176219). Kangra Airport (Gaggal) is approximately 20 km away. HPCA Stadium is about 6 km from the property.",
  },
  {
    question: "Is breakfast included?",
    answer: "Yes, a complimentary buffet breakfast is included with your stay. You can also dine at our on-site restaurant.",
  },
  {
    question: "Is WiFi and parking available?",
    answer: "Yes, free high-speed WiFi is available throughout the property and complimentary on-site private parking is provided.",
  },
];

export const ATTRACTIONS = [
  { name: "Triund Trek", distance: "Near property", desc: "Famous Himalayan trek with panoramic Dhauladhar views — trek starts near Triund Camp." },
  { name: "Bhagsu Waterfall", distance: "3 km", desc: "Popular waterfall and temple near Bhagsunag, perfect for a short scenic hike." },
  { name: "Dalai Lama Temple", distance: "4 km", desc: "Iconic Tsuglagkhang Complex in McLeod Ganj — centre of Tibetan Buddhism." },
  { name: "HPCA Stadium", distance: "6 km", desc: "Himachal Pradesh Cricket Association Stadium with stunning mountain backdrop." },
];

export const STATS = [
  { value: 32, suffix: "", label: "Guest Capacity" },
  { value: 8, suffix: "", label: "Eco A-Frame Cottages" },
  { value: 20, suffix: " km", label: "From Kangra Airport" },
  { value: 6, suffix: " km", label: "From HPCA Stadium" },
];
