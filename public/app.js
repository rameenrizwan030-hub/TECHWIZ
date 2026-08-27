// FurEver Care - Main Application Script
(function () {
"use strict";

// ==========================================
// COMPLETE RESTORED DATASETS (Zero Emojis, 100% Preserved Data)
// ==========================================
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "Cozy Cat Bed",
    category: "Beds",
    price: 3200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80",
    description: "Ultra-soft plush cave bed designed to give cats and small pets secure, warm sleep."
  },
  {
    id: 2,
    name: "Orthopedic Memory Foam Dog Bed",
    category: "Beds",
    price: 5800,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",
    description: "Therapeutic memory foam base supporting joint relief, spinal alignment, and restful recovery."
  },
  {
    id: 3,
    name: "Plush Donut Calming Bed",
    category: "Beds",
    price: 4200,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=700&q=80",
    description: "Round shag faux-fur bed with raised rim providing head support and anxiety-relieving security."
  },
  {
    id: 4,
    name: "Elevated Breathable Pet Cot",
    category: "Beds",
    price: 4900,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80",
    description: "Cooling raised mesh cot that promotes airflow and keeps pets comfortable indoors and outdoors."
  },
  {
    id: 5,
    name: "Pet Brush",
    category: "Grooming",
    price: 950,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=80",
    description: "Dual-sided pin and bristle brush for daily detangling and smoothing coat shine."
  },
  {
    id: 6,
    name: "Deshedding Undercoat Rake",
    category: "Grooming",
    price: 1450,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1527526029430-319f10814151?auto=format&fit=crop&w=700&q=80",
    description: "Gently removes loose undercoat and deep tangles without scratching sensitive pet skin."
  },
  {
    id: 7,
    name: "Hypoallergenic Oatmeal Shampoo",
    category: "Grooming",
    price: 1250,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
    description: "Soothing natural formula with colloidal oatmeal and aloe vera to relieve dry, itchy skin."
  },
  {
    id: 8,
    name: "Stainless Steel Nail Clipper & File",
    category: "Grooming",
    price: 850,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=700&q=80",
    description: "Precision angled blades with safety stop guard to prevent over-cutting nails."
  },
  {
    id: 9,
    name: "Quick-Dry Microfiber Pet Towel",
    category: "Grooming",
    price: 750,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=700&q=80",
    description: "Super-absorbent microfiber towel absorbing 5x water volume for rapid drying after bath time."
  },
  {
    id: 10,
    name: "Enzymatic Dental Care Kit",
    category: "Grooming",
    price: 1650,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=700&q=80",
    description: "Veterinarian-formulated poultry-flavor enzymatic toothpaste with dual-end toothbrush and finger brush."
  },
  {
    id: 11,
    name: "Premium Dog Food",
    category: "Food",
    price: 4500,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80",
    description: "Rich in real chicken protein and whole grains for peak vitality and lean muscle support."
  },
  {
    id: 12,
    name: "Cat Food",
    category: "Food",
    price: 2800,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=700&q=80",
    description: "Taurine-rich salmon recipe supporting healthy vision, digestion, and shiny fur."
  },
  {
    id: 13,
    name: "Puppy Food",
    category: "Food",
    price: 3400,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=700&q=80",
    description: "Formulated with DHA and essential minerals for healthy brain, bone, and immune growth."
  },
  {
    id: 14,
    name: "Grain-Free Salmon & Sweet Potato",
    category: "Food",
    price: 4900,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=80",
    description: "Hypoallergenic single-protein dry recipe with omega-3 fatty acids for sensitive stomachs."
  },
  {
    id: 15,
    name: "Gourmet Wet Food Pouch Pack",
    category: "Food",
    price: 1850,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=700&q=80",
    description: "Delicious gravy assortment of chicken, turkey, and tuna providing wholesome hydration."
  },
  {
    id: 16,
    name: "Timothy Hay & Herbal Meadow Blend",
    category: "Food",
    price: 1200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=80",
    description: "Hand-selected high-fiber sun-cured hay promoting optimal digestive and dental health in rabbits."
  },
  {
    id: 17,
    name: "Pet Collar",
    category: "Accessories",
    price: 850,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=700&q=80",
    description: "Padded reflective nylon collar with sturdy quick-release buckle and ID ring."
  },
  {
    id: 18,
    name: "Heavy-Duty Retractable Leash",
    category: "Accessories",
    price: 1750,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80",
    description: "5-meter tangle-free nylon cord with one-touch quick-lock brake and ergonomic anti-slip grip."
  },
  {
    id: 19,
    name: "Harness",
    category: "Accessories",
    price: 2100,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=80",
    description: "No-pull ergonomic harness with breathable mesh padding and front/back leash attachments."
  },
  {
    id: 20,
    name: "Stainless Steel Non-Slip Bowls",
    category: "Accessories",
    price: 1100,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&w=700&q=80",
    description: "Rust-proof food-grade double bowl set with rubberized base preventing spills and tip-overs."
  },
  {
    id: 21,
    name: "Interactive Smart Laser Ball",
    category: "Accessories",
    price: 1400,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=700&q=80",
    description: "360-degree self-rolling electronic motion toy with LED light keeping indoor pets active."
  },
  {
    id: 22,
    name: "Pet Toy",
    category: "Accessories",
    price: 650,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1535294435445-d7249524ef2e?auto=format&fit=crop&w=700&q=80",
    description: "Interactive plush squeaky toy designed for gentle tossing and indoor games."
  },
  {
    id: 23,
    name: "Automatic Fresh Water Fountain",
    category: "Accessories",
    price: 3800,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",
    description: "2.5L quiet filtration fountain with triple-action carbon filter ensuring fresh, oxygenated water."
  },
  {
    id: 24,
    name: "Pet Carrier",
    category: "Accessories",
    price: 6200,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=700&q=80",
    description: "Airline-approved breathable soft-sided carrier with fleece bed and safety strap."
  }
];

const DEFAULT_PETS = [
  { id: "pet-1", name: "Max", species: "Dog", type: "Dog", breed: "Golden Retriever", age: "2 Years", gender: "Male", location: "Clifton Rescue Center, Karachi", status: "Available", image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80", description: "Friendly, playful, and fully house-trained. Max adores people and gets along great with other dogs.", story: "Max was found abandoned during the monsoon season. After gentle rehabilitation, he is thriving, cheerful, and ready to bring unconditional love to an active family." },
  { id: "pet-2", name: "Luna", species: "Cat", type: "Cat", breed: "Domestic Shorthair", age: "1 Year", gender: "Female", location: "PECHS Foster Home, Karachi", status: "Looking for Home", image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80", description: "Quiet, gentle lap-cat who loves purring by sunny windows and chasing plush toy mice.", story: "Rescued as an orphaned kitten, Luna was nurtured by our foster volunteers. She is vaccinated, spayed, and looking for a peaceful forever home." },
  { id: "pet-3", name: "Charlie", species: "Dog", type: "Dog", breed: "Labrador Retriever", age: "3 Years", gender: "Male", location: "DHA Adoptive Home, Karachi", status: "Adopted", image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80", description: "Gentle giant who loves beach walks, swimming, and being around children.", story: "Charlie was successfully adopted by a wonderful family of four. He now enjoys weekend beach runs and sleeps at the foot of his young best friend's bed." },
  { id: "pet-4", name: "Bella", species: "Cat", type: "Cat", breed: "Persian Calico Mix", age: "2 Years", gender: "Female", location: "Gulshan Rescue Shelter, Karachi", status: "Available", image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80", description: "Fluffy, calm, and affectionate. Enjoys chin scratches and relaxing in cozy beds.", story: "Bella came to our center when her elderly owner relocated. She has adapted wonderfully and is eager to share warmth and gentle companionship." },
  { id: "pet-5", name: "Snowy", species: "Rabbit", type: "Rabbit", breed: "Mini Lop", age: "8 Months", gender: "Male", location: "Korangi Sanctuary, Karachi", status: "Available", image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80", description: "Curious and docile rabbit who loves fresh greens, hay treats, and gentle nose boops.", story: "Rescued from an overcrowded market, Snowy has regained full health and vitality. He is litter-trained and ideal for a bunny-proofed indoor home." },
  { id: "pet-6", name: "Rocky", species: "Dog", type: "Dog", breed: "German Shepherd Mix", age: "4 Years", gender: "Male", location: "Malir Sanctuary, Karachi", status: "Adopted", image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5495?auto=format&fit=crop&w=800&q=80", description: "Loyal, protective, and highly intelligent companion with strong obedience training.", story: "Rocky suffered a severe paw injury on the highway. Following surgery and months of physical therapy, he was adopted by a loving vet technician." },
  { id: "pet-7", name: "Daisy", species: "Cat", type: "Cat", breed: "Tabby Shorthair", age: "6 Months", gender: "Female", location: "North Nazimabad Foster, Karachi", status: "Looking for Home", image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80", description: "Playful kitten full of energy and curious exploration, always eager to cuddle after playtime.", story: "Found orphaned with her siblings at 3 weeks old, Daisy was bottle-fed and raised in a family environment. She is lively, healthy, and very social." },
  { id: "pet-8", name: "Milo", species: "Dog", type: "Dog", breed: "Beagle", age: "1.5 Years", gender: "Male", location: "Clifton Foster Care, Karachi", status: "Available", image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80", description: "Happy-go-lucky hound with a heart of gold. Loves scent puzzles and wagging his tail.", story: "Surrendered due to family downsizing, Milo is eager to find a forever family that enjoys daily outdoor walks and backyard playtime." },
  { id: "pet-9", name: "Hazel", species: "Rabbit", type: "Rabbit", breed: "Dutch Rabbit", age: "1 Year", gender: "Female", location: "Korangi Shelter, Karachi", status: "Adopted", image: "https://images.unsplash.com/photo-1591382386627-349b692688ff?auto=format&fit=crop&w=800&q=80", description: "Inquisitive and calm bunny with distinctive classic Dutch markings.", story: "Adopted into an indoor sanctuary where she bonded with another rescued rabbit. Both are now living their best bunny lives together." },
  { id: "pet-10", name: "Oliver", species: "Cat", type: "Cat", breed: "British Shorthair Mix", age: "3 Years", gender: "Male", location: "PECHS Rescue Center, Karachi", status: "Available", image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80", description: "Dignified, calm companion with a soft plush coat who loves companionship and gentle petting.", story: "Oliver was rescued from a construction site where workers fed him. He is gentle, well-mannered, vaccinated, and dreams of a quiet home." }
];

const DEFAULT_DOCTORS = [
  { id: "doc-1", name: "Dr. Ayesha Khan", specialization: "Small Animal Medicine", experience: "9 years experience", clinic: "Paws & Wellness Clinic · Clifton", image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80", description: "Known for calm consultations, preventive healthcare, and stress-free care plans for dogs and cats.", days: ["Monday", "Wednesday", "Friday", "Saturday"], slots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"] },
  { id: "doc-2", name: "Dr. Hamza Malik", specialization: "Surgery & Orthopedics", experience: "12 years experience", clinic: "Happy Tails Animal Hospital · PECHS", image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80", description: "Specialist in trauma recovery, soft tissue surgery, and compassionate urgent care procedures.", days: ["Tuesday", "Thursday", "Saturday", "Sunday"], slots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"] },
  { id: "doc-3", name: "Dr. Sara Ahmed", specialization: "Dermatology & Nutrition", experience: "7 years experience", clinic: "Whiskers & Wags Care · Gulshan", image: "https://images.unsplash.com/photo-1594824813596-f3630fcf20aa?auto=format&fit=crop&w=600&q=80", description: "Focuses on chronic skin allergies, coat recovery, and customized clinical nutrition plans.", days: ["Monday", "Tuesday", "Thursday", "Friday"], slots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"] },
  { id: "doc-4", name: "Dr. Bilal Tariq", specialization: "Emergency & Critical Care", experience: "10 years experience", clinic: "Central Veterinary Hospital · DHA", image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80", description: "Expert in diagnostics, acute resuscitation, and emergency patient stabilization.", days: ["Monday", "Wednesday", "Thursday", "Sunday"], slots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"] },
  { id: "doc-5", name: "Dr. Fatima Noor", specialization: "Feline Specialist & Internal Medicine", experience: "8 years experience", clinic: "Cat & Kitten Care Clinic · Clifton", image: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=600&q=80", description: "Passionate about low-stress feline handling, endocrine disorders, and senior cat wellness.", days: ["Tuesday", "Wednesday", "Friday", "Saturday"], slots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"] },
  { id: "doc-6", name: "Dr. Usman Raza", specialization: "Exotic Pets & Avian Care", experience: "6 years experience", clinic: "Pet Haven Clinic · North Nazimabad", image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80", description: "Specialized health management for rabbits, birds, pocket pets, and rescue animals.", days: ["Monday", "Wednesday", "Friday", "Sunday"], slots: ["09:00 AM", "10:00 AM", "11:30 AM", "02:00 PM", "03:30 PM", "05:00 PM"] }
];

const DEFAULT_LOCATIONS = [
  { id: "loc-1", name: "Paws & Wellness Veterinary Clinic", category: "Veterinary Clinic", address: "Clifton Block 5, Karachi", phone: "+92 21 3582 1144", hours: "Mon–Sat · 9:00 AM–8:00 PM", rating: 4.9, services: ["Routine Checkups", "Vaccinations", "Dental Scaling", "Digital X-Ray"], image: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-2", name: "Happy Tails 24/7 Animal Hospital", category: "Pet Hospital", address: "PECHS Block 2, Shahrah-e-Faisal, Karachi", phone: "+92 21 3438 7654", hours: "Open 24 Hours (Emergency Available)", rating: 4.8, services: ["24/7 Emergency Trauma", "Surgery", "Inpatient ICU", "Ultrasound Diagnostics"], image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-3", name: "The Groom Room Luxury Pet Spa", category: "Grooming Center", address: "DHA Phase 6, Bukhari Commercial, Karachi", phone: "+92 321 555 1020", hours: "Tue–Sun · 10:00 AM–8:00 PM", rating: 4.9, services: ["Hydromassage Bath", "Breed-Specific Haircuts", "Deshedding", "Pawdicure & Ear Clean"], image: "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-4", name: "Whiskers & Paws Mega Pet Store", category: "Pet Shop", address: "North Nazimabad Block H, Karachi", phone: "+92 333 903 2211", hours: "Daily · 10:00 AM–10:00 PM", rating: 4.7, services: ["Imported Food & Treats", "Toys & Leashes", "Orthopedic Beds", "Cages & Kennels"], image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-5", name: "MedVet 24/7 Veterinary Pharmacy", category: "Pet Pharmacy", address: "Gulshan-e-Iqbal Block 13-C, Karachi", phone: "+92 21 3498 2200", hours: "Open 24 Hours Daily", rating: 4.8, services: ["Prescription Veterinary Meds", "Flea & Tick Prevention", "Vitamins & Joint Care", "Urgent Home Delivery"], image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-6", name: "FurEver Rescue & Adoption Sanctuary", category: "Adoption Center", address: "Korangi Creek Road, Karachi", phone: "+92 301 700 4412", hours: "Daily · 11:00 AM–6:00 PM", rating: 4.9, services: ["Pet Adoption Meet-and-Greet", "Foster Support", "Rescue Rehabilitation", "Shelter Tours"], image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-7", name: "Clifton Seaside Veterinary Specialists", category: "Veterinary Clinic", address: "Sea View Road, Clifton Block 2, Karachi", phone: "+92 21 3537 9900", hours: "Mon–Sat · 9:30 AM–7:30 PM", rating: 4.8, services: ["Senior Pet Care", "Dermatology Clinic", "Microchipping", "Nutritional Counseling"], image: "https://images.unsplash.com/photo-1556760544-74068565f05c?auto=format&fit=crop&w=800&q=80" },
  { id: "loc-8", name: "Fluffy Friends Grooming Studio", category: "Grooming Center", address: "Alamgir Road, Bahadurabad, Karachi", phone: "+92 300 882 3411", hours: "Daily · 11:00 AM–9:00 PM", rating: 4.6, services: ["Medicated Baths", "Teeth Brushing", "De-matting", "Flea & Tick Dip"], image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80" }
];

const DEFAULT_VIDEOS = [
  { id: "vid-1", title: "How to Brush Your Dog's Coat Properly", category: "Grooming", description: "Step-by-step techniques to detangle coats, reduce shedding, and ensure brushing is calm and comfortable.", thumbnail: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=1Hyg5qT8Y7A" },
  { id: "vid-2", title: "Cat Care 101: Essentials for Every Cat Parent", category: "Cat care", description: "Simple everyday habits covering litter box setup, scratching trees, feeding routines, and indoor activity.", thumbnail: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=JxWf8pTz4sY" },
  { id: "vid-3", title: "Positive Reinforcement Dog Training Guide", category: "Training", description: "Build deep trust and rapid learning with short, reward-based obedience sessions at home.", thumbnail: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=V8D3J4wQ6uE" },
  { id: "vid-4", title: "Pet Nutrition: Portion Control & Healthy Diets", category: "Nutrition", description: "Learn how veterinarians assess balanced proteins, portion sizing, healthy treats, and hydration.", thumbnail: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=2QZ3wqZ8r0c" },
  { id: "vid-5", title: "At-Home Pet First Aid & Emergency Response", category: "Pet health", description: "Vital CPR basics, wound bandaging methods, and how to safely stabilize a pet before reaching the vet clinic.", thumbnail: "https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=5JmK3x5mM5A" },
  { id: "vid-6", title: "Complete Puppy Care: The First 48 Hours", category: "Dog care", description: "Essential guidance on puppy-proofing rooms, establishing sleeping schedules, and calm crate introduction.", thumbnail: "https://images.unsplash.com/photo-1591769225440-811ad7d6eab2?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=YF_dF3yY8q8" },
  { id: "vid-7", title: "Stress-Free Bath Time Routine for Pets", category: "Grooming", description: "Make bath time pleasant and calm with gentle water temperature control and positive reinforcement.", thumbnail: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=2w8E8V7aB4I" },
  { id: "vid-8", title: "Daily Pet Health Checks: 2-Minute Full Body Scan", category: "General pet-care tips", description: "A quick visual check for ears, eyes, paws, gums, and skin to detect health issues before they become serious.", thumbnail: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80", url: "https://www.youtube.com/watch?v=k5q6U7a9F9I" }
];

const DEFAULT_MEDICAL = [
  { id: "med-1", pet: "Bella", owner: "Rizwan Ahmed", date: "2026-08-18", doctor: "Dr. Ayesha Khan", reason: "Routine Wellness & Annual Vaccine", symptoms: "None / lively and active puppy behavior", diagnosis: "Healthy growth milestones and strong vitals", treatment: "DHPP Core Booster & Broad-Spectrum Deworming", notes: "Weight is optimal at 14.2kg. Heart and respiratory sounds normal. Advised high-protein puppy diet.", followUp: "2026-11-18" },
  { id: "med-2", pet: "Milo", owner: "Fatima Zahra", date: "2026-08-14", doctor: "Dr. Sara Ahmed", reason: "Excessive Scratching & Fur Loss", symptoms: "Skin erythema around neck and restless scratching", diagnosis: "Allergic Flea Dermatitis (Type I Hypersensitivity)", treatment: "Topical soothing foam & oral antihistamine", notes: "Skin swab clear of secondary fungal growth. Prescribed hypoallergenic shampoo for 3 weeks.", followUp: "2026-08-28" },
  { id: "med-3", pet: "Rocky", owner: "Hamza Sheikh", date: "2026-08-10", doctor: "Dr. Hamza Malik", reason: "Right Foreleg Limping After Run", symptoms: "Reluctance to bear weight; slight warmth on right carpus", diagnosis: "Mild Soft-Tissue Carpal Ligament Strain", treatment: "Carprofen NSAID chewables for 5 days", notes: "Radiographs confirm no hairline fractures. Prescribed 7 days of strict crate rest and warm compresses.", followUp: "2026-08-24" },
  { id: "med-4", pet: "Luna", owner: "Ayesha Siddiqui", date: "2026-08-05", doctor: "Dr. Fatima Noor", reason: "Dental Plaque & Halitosis", symptoms: "Persistent bad breath and yellowish calculus along molars", diagnosis: "Grade 1 Periodontal Disease & Gingivitis", treatment: "Ultrasonic Dental Scaling & Fluoride Polish", notes: "Gums healthy with no deep pocketing. Introduced daily enzymatic dental treats and water additive.", followUp: "2026-11-05" },
  { id: "med-5", pet: "Snowy", owner: "Bilal Qureshi", date: "2026-07-29", doctor: "Dr. Usman Raza", reason: "Decreased Appetite & Lethargy", symptoms: "Reduced timothy hay intake and fewer fecal pellets", diagnosis: "Early Stage Gastrointestinal (GI) Hypomotility", treatment: "Subcutaneous fluid therapy, Metoclopramide, Critical Care syringe feed", notes: "Bunny recovered normal gut sounds and appetite within 24 hours. Advised increasing dietary fiber.", followUp: "2026-08-12" },
  { id: "med-6", pet: "Charlie", owner: "Zoya Khan", date: "2026-07-22", doctor: "Dr. Bilal Tariq", reason: "Ear Head-Shaking & Scratching", symptoms: "Dark ceruminous discharge and sensitivity in left ear", diagnosis: "Otitis Externa (Malassezia Yeast Overgrowth)", treatment: "Posatex Otic antifungal/antibacterial drops for 10 days", notes: "Ear canal gently flushed in clinic. Keep ears dry following future baths or swimming.", followUp: "2026-08-06" },
  { id: "med-7", pet: "Daisy", owner: "Tariq Mehmood", date: "2026-07-15", doctor: "Dr. Ayesha Khan", reason: "Vomiting & Refusal to Eat", symptoms: "Acute vomiting after snacking on houseplant leaf", diagnosis: "Mild Non-Toxic Botanical Gastritis", treatment: "Maropitant antiemetic injection & gastrointestinal wet food", notes: "Patient fully rehydrated. Owner given a reference list of safe vs. toxic indoor house plants.", followUp: "2026-07-25" },
  { id: "med-8", pet: "Oliver", owner: "Maryam Ali", date: "2026-07-02", doctor: "Dr. Fatima Noor", reason: "Senior Cat Annual Health Screening", symptoms: "Mild increase in water bowl drinking frequency", diagnosis: "Senior Baseline Assessment / Normal Renal Function", treatment: "Senior Omega-3 wellness supplementation", notes: "Complete blood count, BUN, and creatinine well within healthy baseline limits. Blood pressure normal.", followUp: "2026-10-02" }
];

const DEFAULT_TREATMENTS = [
  { id: "treat-1", pet: "Milo", date: "2026-08-12", doctor: "Dr. Ayesha Khan", treatment: "General check-up", status: "Completed", notes: "Full physiological examination. Heart, lungs, joints, and coat in excellent health condition." },
  { id: "treat-2", pet: "Bruno", date: "2026-08-10", doctor: "Dr. Hamza Malik", treatment: "Vaccination", status: "Completed", notes: "Annual Rabies and DHPP 7-in-1 booster shots administered. Immunization passport updated." },
  { id: "treat-3", pet: "Coco", date: "2026-08-06", doctor: "Dr. Ayesha Khan", treatment: "Dental check-up", status: "Completed", notes: "Ultrasonic plaque scaling performed. Gingival margins healthy with zero periodontal pockets." },
  { id: "treat-4", pet: "Daisy", date: "2026-07-31", doctor: "Dr. Hamza Malik", treatment: "Minor injury treatment", status: "Recovering", notes: "Superficial paw pad laceration disinfected and bandaged. Pet showing swift recovery." },
  { id: "treat-5", pet: "Luna", date: "2026-07-26", doctor: "Dr. Sara Ahmed", treatment: "Skin treatment", status: "Follow-up due", notes: "Therapeutic medicated bath and topical barrier mousse applied for flea sensitivity dermatitis." },
  { id: "treat-6", pet: "Ollie", date: "2026-07-20", doctor: "Dr. Sara Ahmed", treatment: "Grooming-related care", status: "Completed", notes: "Severe belly matting safely dematted and trimmed. Soothing aloe conditioner applied." },
  { id: "treat-7", pet: "Bella", date: "2026-07-14", doctor: "Dr. Bilal Tariq", treatment: "Follow-up treatment", status: "Completed", notes: "Post-operative incision check completed. Wound fully healed; suture removal not required." },
  { id: "treat-8", pet: "Snowy", date: "2026-07-08", doctor: "Dr. Usman Raza", treatment: "General check-up", status: "Completed", notes: "Small herbivore wellness check. Incisor alignment, cecal digestion, and weight recorded." }
];

const DEFAULT_APPOINTMENTS = [
  { id: "apt-1", doctor: "Dr. Ayesha Khan", clinic: "Paws & Wellness Clinic", time: "09:00 AM", date: "Today", pet: "Bella (Dog) - Routine Wellness", status: "Booked" },
  { id: "apt-2", doctor: "Dr. Ayesha Khan", clinic: "Paws & Wellness Clinic", time: "10:00 AM", date: "Today", pet: "Open for booking", status: "Available" },
  { id: "apt-3", doctor: "Dr. Hamza Malik", clinic: "Happy Tails Animal Hospital", time: "11:30 AM", date: "Today", pet: "Rocky (Dog) - Orthopedic Follow-up", status: "Booked" },
  { id: "apt-4", doctor: "Dr. Sara Ahmed", clinic: "Whiskers & Wags Care", time: "02:00 PM", date: "Today", pet: "Open for booking", status: "Available" },
  { id: "apt-5", doctor: "Dr. Bilal Tariq", clinic: "Central Veterinary Hospital", time: "03:30 PM", date: "Today", pet: "Luna (Cat) - Dermatology Check", status: "Booked" },
  { id: "apt-6", doctor: "Dr. Fatima Noor", clinic: "Cat & Kitten Care Clinic", time: "05:00 PM", date: "Today", pet: "Open for booking", status: "Available" }
];

const DEFAULT_STORIES = [
  {
    id: "story-1",
    petName: "Max",
    species: "Golden Retriever",
    title: "Max's New Active Home",
    adoptedBy: "The Siddiqui Family · DHA, Karachi",
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80",
    story: "Found abandoned during monsoon rains, Max was rescued, nursed back to health, and adopted by a loving family with two young boys. Today, he is thriving, loves morning park fetch games, and is an inseparable companion."
  },
  {
    id: "story-2",
    petName: "Luna",
    species: "Domestic Shorthair Cat",
    title: "Luna's Sunny Perch Sanctuary",
    adoptedBy: "Ayesha & Bilal · PECHS, Karachi",
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80",
    story: "Rescued as a fragile 3-week-old orphan kitten, Luna was nurtured by volunteer foster parents. She was adopted into a serene apartment and now spends her afternoons purring in sunny window spots and cuddling every evening."
  },
  {
    id: "story-3",
    petName: "Rocky",
    species: "German Shepherd Mix",
    title: "Rocky: From Road Injury to Loyal Protector",
    adoptedBy: "Dr. Hamza Malik · Clifton, Karachi",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5495?auto=format&fit=crop&w=800&q=80",
    story: "After undergoing surgery and months of rehabilitation for a highway leg fracture at our sanctuary, Rocky was adopted by a veterinarian. He has made a 100% recovery and is now a certified companion dog."
  },
  {
    id: "story-4",
    petName: "Snowy",
    species: "Mini Lop Rabbit",
    title: "Snowy's Indoor Bunny Kingdom",
    adoptedBy: "Zainab & Family · Gulshan, Karachi",
    image: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80",
    story: "Rescued from an overcrowded market stall, Snowy found a safe haven in a spacious, bunny-proofed indoor home. He free-roams happily, enjoys fresh timothy hay treats, and greets his family with gentle nose boops."
  },
  {
    id: "story-5",
    petName: "Charlie",
    species: "Labrador Retriever",
    title: "Charlie's Seaside Beach Adventure",
    adoptedBy: "Tariq & Sons · Clifton Beach, Karachi",
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80",
    story: "Charlie was surrendered when his prior owners relocated abroad. He was adopted by a warm seaside household where he enjoys weekend beach walks, swimming, and sleeping peacefully by his young best friend's bed."
  },
  {
    id: "story-6",
    petName: "Bella",
    species: "Persian Calico Mix Cat",
    title: "Bella's Peaceful Studio Haven",
    adoptedBy: "Maryam Raza · North Nazimabad, Karachi",
    image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=800&q=80",
    story: "Bella came to our adoption center when her elderly owner passed away. She was adopted by a work-from-home designer and now lives a blissful life relaxing in cozy plush beds and keeping her human calm and inspired."
  }
];

const DEFAULT_EVENTS = [
  {
    date: "12 Sep, 2026",
    title: "Free Rabies & Wellness Drive",
    text: "Community pet vaccination camp with complimentary clinical check-ups by top veterinarians at Clifton Park."
  },
  {
    date: "20 Sep, 2026",
    title: "Mega Pet Adoption Fair",
    text: "Meet over 25 rescued dogs, cats, and rabbits looking for warm forever homes. Meetup & foster counseling on site."
  },
  {
    date: "05 Oct, 2026",
    title: "Pet Care & First Aid Workshop",
    text: "Interactive seminar on emergency CPR, pet nutrition, grooming techniques, and responsible pet parenting."
  }
];

const DEFAULT_EMERGENCY = [
  { type: "24/7 Trauma Emergency", name: "Karachi Central Vet Hospital", phone: "+92 21 3438 7654", description: "Fully staffed trauma care and surgical team available round the clock." },
  { type: "Pet Poison & Toxicity Helpline", name: "Animal Poison Advisory", phone: "+92 300 999 1122", description: "Urgent guidance for accidental toxin, plant, or chemical ingestion." },
  { type: "Rescue Animal Ambulance", name: "FurEver Emergency Dispatch", phone: "+92 301 700 4412", description: "Mobile rescue assistance for injured street pets and distress cases." }
];

const DEFAULT_FEEDBACK = [
  {
    id: "fb-1",
    name: "Rizwan Ahmed",
    email: "rizwan@example.com",
    role: "Dog Parent",
    petName: "Bella (Golden Retriever)",
    rating: 5,
    category: "Veterinary Consultations & Doctors",
    message: "Dr. Ayesha Khan was remarkably gentle and thorough during Bella's routine wellness exam. The vaccination tracking and nutrition advice provided were exceptionally clear and reassuring!",
    recommend: "Definitely!",
    date: "2 days ago",
    avatarIcon: "bi-person-heart",
    isNew: false
  },
  {
    id: "fb-2",
    name: "Ayesha Siddiqui",
    email: "ayesha@example.com",
    role: "Adoptive Pet Parent",
    petName: "Luna (Calico Cat)",
    rating: 5,
    category: "Rescue Pet Adoption Process",
    message: "Adopting Luna through FurEver Care was such a heartwarming and seamless experience. The foster home shared all her medical history notes, and the meetup was lovely!",
    recommend: "Definitely!",
    date: "5 days ago",
    avatarIcon: "bi-heart-fill",
    isNew: false
  },
  {
    id: "fb-3",
    name: "Tariq Mehmood",
    email: "tariq@example.com",
    role: "Multi-Pet Parent",
    petName: "Charlie & Milo",
    rating: 5,
    category: "Pet Products & Essentials Shop",
    message: "The orthopedic cozy bed and grooming brushes we explored here arrived quickly and were premium grade. Both our dog and cat are thrilled!",
    recommend: "Definitely!",
    date: "1 week ago",
    avatarIcon: "bi-suit-heart-fill",
    isNew: false
  },
  {
    id: "fb-4",
    name: "Zainab Raza",
    email: "zainab@example.com",
    role: "Rabbit / Small Pet Parent",
    petName: "Snowy (Mini Lop)",
    rating: 4,
    category: "Medical Tracking & Health Records",
    message: "Finding qualified small animal veterinarians in Karachi used to be challenging. FurEver Care connected us with Dr. Usman Raza for Snowy's care. Outstanding companion platform!",
    recommend: "Highly Likely",
    date: "2 weeks ago",
    avatarIcon: "bi-stars",
    isNew: false
  }
];

// App State
const state = {
  name: "",
  email: "",
  role: "owner",
  pet: null,
  vet: null,
  products: [...DEFAULT_PRODUCTS],
  pets: [...DEFAULT_PETS],
  locations: [...DEFAULT_LOCATIONS],
  videos: [...DEFAULT_VIDEOS],
  doctors: [...DEFAULT_DOCTORS],
  medical: [...DEFAULT_MEDICAL],
  treatments: [...DEFAULT_TREATMENTS],
  appointments: [...DEFAULT_APPOINTMENTS],
  feedback: [...DEFAULT_FEEDBACK],
  emergency: [...DEFAULT_EMERGENCY],
  stories: [...DEFAULT_STORIES],
  events: [...DEFAULT_EVENTS],
  cartCount: 0
};

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const STORAGE_KEY = "fureverCareUser";
const APPOINTMENTS_STORAGE_KEY = "fureverCareAppointments";
const FEEDBACK_STORAGE_KEY = "fureverCareFeedback";
let pendingPetPhoto = null;

// ==========================================
// LOCAL STORAGE PERSISTENCE
// ==========================================
function saveUserToStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      name: state.name,
      email: state.email,
      role: state.role,
      pet: state.pet,
      vet: state.vet,
      cartCount: state.cartCount
    }));
  } catch (e) {
    console.warn("Could not save user to localStorage", e);
  }
}

function loadUserFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    console.warn("Could not read user from localStorage", e);
    return null;
  }
}

function clearUserStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
}

function isValidEmail(v) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

// Navigation Structure with verified Bootstrap Icons
const roleMenus = {
  owner: [
    ["MAIN", "dashboard", "bi-grid-fill", "Dashboard"],
    ["PET CARE", "petForm", "bi-pencil-square", "Pet Information"],
    ["", "petProfile", "bi-suit-heart-fill", "Pet Profile"],
    ["", "feeding", "bi-cup-hot-fill", "Feeding Guide"],
    ["", "grooming", "bi-camera-video-fill", "Grooming Videos"],
    ["", "videos", "bi-play-circle-fill", "Pet Care Videos"],
    ["", "health", "bi-heart-pulse-fill", "Health Tips"],
    ["", "training", "bi-award-fill", "Training Tips"],
    ["EXPLORE", "products", "bi-bag-heart-fill", "Pet Products"],
    ["", "adoption", "bi-heart-fill", "Pet Adoption"],
    ["", "locations", "bi-geo-alt-fill", "Find Local Care"],
    ["", "doctors", "bi-calendar2-heart-fill", "Book a Vet"],
    ["RECORDS", "medical", "bi-clipboard2-pulse-fill", "Medical & Treatments"],
    ["COMMUNITY", "stories", "bi-stars", "Success Stories"],
    ["", "events", "bi-calendar-event-fill", "Events"],
    ["", "emergency", "bi-exclamation-triangle-fill", "Emergency Help"],
    ["", "feedback", "bi-chat-square-heart-fill", "Feedback"],
    ["", "contact", "bi-envelope-fill", "Contact Us"]
  ],
  vet: [
    ["MAIN", "dashboard", "bi-grid-fill", "Dashboard"],
    ["PROFILE", "vetForm", "bi-person-vcard", "Vet Information"],
    ["", "vetProfile", "bi-person-badge-fill", "My Profile"],
    ["WORKSPACE", "doctors", "bi-calendar2-heart-fill", "Doctors & Bookings"],
    ["", "appointments", "bi-calendar2-week-fill", "Appointment Slots"],
    ["", "medical", "bi-clipboard2-pulse-fill", "Medical & Treatments"],
    ["CARE", "products", "bi-bag-heart-fill", "Pet Products"],
    ["", "videos", "bi-play-circle-fill", "Pet Care Videos"],
    ["MORE", "contact", "bi-geo-alt-fill", "Contact Us"]
  ],
  shelter: [
    ["MAIN", "dashboard", "bi-grid-fill", "Dashboard"],
    ["ADOPTION", "adoption", "bi-heart-fill", "Adoptable Pets"],
    ["", "stories", "bi-stars", "Success Stories"],
    ["", "events", "bi-calendar-event-fill", "Events"],
    ["CARE & HELP", "locations", "bi-geo-alt-fill", "Find Local Care"],
    ["", "products", "bi-bag-heart-fill", "Pet Products"],
    ["", "emergency", "bi-exclamation-triangle-fill", "Emergency Help"],
    ["CONTACT", "shelterContact", "bi-building-fill", "Shelter Contact"]
  ]
};

const labels = {
  dashboard: "Dashboard",
  petForm: "Pet Information",
  petProfile: "Pet Profile",
  feeding: "Feeding Guide",
  grooming: "Grooming Videos",
  videos: "Pet Care Videos",
  health: "Health Tips",
  training: "Training Tips",
  products: "Pet Products & Shop",
  locations: "Find Local Care",
  doctors: "Veterinary Doctors & Booking",
  emergency: "Emergency Help",
  feedback: "Feedback",
  contact: "Contact Us",
  about: "About Us",
  vetForm: "Vet Information",
  vetProfile: "My Profile",
  appointments: "Appointment Slots",
  medical: "Medical History & Treatments",
  adoption: "Pet Adoption",
  stories: "Success Stories",
  events: "Events & Announcements",
  shelterContact: "Shelter Contact"
};

// ==========================================
// 1. DATA FETCHING ARCHITECTURE WITH FALLBACKS
// ==========================================

const isHttp = typeof window !== "undefined" && window.location && window.location.protocol.startsWith("http");

async function loadProducts() {
  if (isHttp) {
    try {
      const res = await fetch("data/products.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.products = data;
      }
    } catch (err) {}
  }
  renderProducts();
}

async function loadPets() {
  if (isHttp) {
    try {
      let res = await fetch("data/pets.json");
      if (!res.ok) res = await fetch("data/adoptable-pets.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.pets = data;
      }
    } catch (err) {}
  }
  renderAdoption();
}

async function loadLocations() {
  if (isHttp) {
    try {
      const res = await fetch("data/locations.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.locations = data;
      }
    } catch (err) {}
  }
  renderLocations();
}

async function loadVideos() {
  if (isHttp) {
    try {
      const res = await fetch("data/videos.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.videos = data;
      }
    } catch (err) {}
  }
  renderVideos();
}

async function loadDoctors() {
  if (isHttp) {
    try {
      const res = await fetch("data/doctors.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.doctors = data;
      }
    } catch (err) {}
  }
  renderDoctors();
}

async function loadMedicalHistory() {
  if (isHttp) {
    try {
      const res = await fetch("data/medical-history.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.medical = data;
      }
    } catch (err) {}
  }
  renderMedical();
}

async function loadTreatments() {
  if (isHttp) {
    try {
      const res = await fetch("data/treatments.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.treatments = data;
      }
    } catch (err) {}
  }
  renderTreatments();
}

async function loadAppointments() {
  if (isHttp) {
    try {
      let res = await fetch("data/appointments.json");
      if (!res.ok) res = await fetch("data/vet-slots.json");
      if (res.ok) {
        const data = await res.json();
        if (data && data.length) state.appointments = data;
      }
    } catch (err) {}
  }
  renderAppointments();
}

async function loadAuxiliaryData() {
  if (isHttp) {
    try {
      const [resEmerg, resStories, resEvents] = await Promise.allSettled([
        fetch("data/emergency-contacts.json").then(r => r.ok ? r.json() : null).catch(() => null),
        fetch("data/success-stories.json").then(r => r.ok ? r.json() : null).catch(() => null),
        fetch("data/events.json").then(r => r.ok ? r.json() : null).catch(() => null)
      ]);
      if (resEmerg.status === "fulfilled" && resEmerg.value && resEmerg.value.length) state.emergency = resEmerg.value;
      if (resStories.status === "fulfilled" && resStories.value && resStories.value.length) state.stories = resStories.value;
      if (resEvents.status === "fulfilled" && resEvents.value && resEvents.value.length) state.events = resEvents.value;
    } catch (e) {}
  }
}

async function loadData() {
  loadFeedback();
  if (isHttp) {
    await Promise.allSettled([
      loadProducts(),
      loadPets(),
      loadLocations(),
      loadVideos(),
      loadDoctors(),
      loadMedicalHistory(),
      loadTreatments(),
      loadAppointments(),
      loadAuxiliaryData()
    ]);
  }
  renderAll();
}

// ==========================================
// 2. ROUTING & HELPER ACTIONS
// ==========================================

function showPage(id) {
  $$(".app-page").forEach(p => p.classList.remove("active-page"));
  const page = $("#" + id);
  if (page) page.classList.add("active-page");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showView(name) {
  $$(".portal-view").forEach(v => v.classList.remove("active-view"));
  const el = $("#" + name + "View");
  if (el) el.classList.add("active-view");
  $$(".side-link").forEach(x => x.classList.toggle("active", x.dataset.view === name));
  const pageTitle = $("#mobilePageTitle");
  if (pageTitle) pageTitle.textContent = labels[name] || "Dashboard";
  $("#sidebar")?.classList.remove("open");
  $("#sidebarBackdrop")?.classList.remove("show");

  // Trigger view-specific renderers to guarantee immediate data presence
  switch (name) {
    case "dashboard":
      renderDashboard();
      break;
    case "petForm":
      prefillPetForm();
      break;
    case "petProfile":
      renderPetProfile();
      break;
    case "feeding":
      renderFeeding();
      break;
    case "products":
      renderPortalProducts();
      break;
    case "adoption":
      renderPortalAdoption();
      break;
    case "locations":
      renderPortalLocations();
      break;
    case "videos":
      renderPortalVideos();
      break;
    case "doctors":
      renderDoctors();
      break;
    case "medical":
      renderMedical();
      renderTreatments();
      break;
    case "vetForm":
      prefillVetForm();
      break;
    case "vetProfile":
      renderVet();
      break;
    case "appointments":
      renderAppointments();
      break;
    case "stories":
      renderStories();
      break;
    case "events":
      renderEvents();
      break;
    case "emergency":
      renderEmergency();
      break;
    case "feedback":
      renderFeedback();
      break;
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    showPage("home");
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function navigateToHome() {
  showPage("home");
}

function openPortalDirectly() {
  if (!state.name) {
    state.name = "Pet Parent";
    state.role = "owner";
    saveUserToStorage();
  }
  enterPortal();
}

function buildNav() {
  const nav = $("#sideNav");
  if (!nav) return;
  nav.innerHTML = "";
  let last = "";
  const menu = roleMenus[state.role] || roleMenus.owner;
  menu.forEach(([section, view, icon, label]) => {
    if (section && section !== last) {
      const d = document.createElement("div");
      d.className = "nav-section";
      d.textContent = section;
      nav.appendChild(d);
      last = section;
    }
    const b = document.createElement("button");
    b.className = "side-link";
    b.dataset.view = view;
    b.innerHTML = `<i class="bi ${icon}"></i><span>${label}</span>`;
    b.onclick = () => showView(view);
    nav.appendChild(b);
  });
}

function updateCartBadge() {
  const badge = $("#cartCountBadge");
  if (badge) {
    badge.textContent = state.cartCount || 0;
  }
}

function addToCart(productName) {
  state.cartCount++;
  updateCartBadge();
  saveUserToStorage();
  showToast(`"${escapeHTML(productName)}" added to your cart.`);
}

function buyNow(productName, price) {
  showToast(`Checkout initiated for "${escapeHTML(productName)}" (Rs. ${Number(price).toLocaleString()}).`);
}

// ==========================================
// 3. UI RENDERING (Home Showcases + Portal Views)
// ==========================================

// Helper HTML generator for a Product Card
function createProductCardHTML(p) {
  return `
    <div class="col-md-6 col-xl-4">
      <article class="product-card">
        <div class="product-image">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=700&q=80';">
        </div>
        <div class="product-body">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="category-badge">${escapeHTML(p.category)}</span>
            <span class="rating-badge"><i class="bi bi-star-fill text-warning me-1"></i>${p.rating ? p.rating.toFixed(1) : "4.8"}</span>
          </div>
          <h5>${escapeHTML(p.name)}</h5>
          <p>${escapeHTML(p.description)}</p>
          <div class="d-flex justify-content-between align-items-center gap-2 mt-auto pt-2">
            <span class="price">Rs. ${Number(p.price).toLocaleString()}</span>
            <div class="d-flex gap-2">
              <button class="btn btn-outline-primary btn-sm" onclick="addToCart('${escapeHTML(p.name)}')" title="Add to Cart">
                <i class="bi bi-cart-plus"></i>
              </button>
              <button class="btn btn-primary btn-sm" onclick="buyNow('${escapeHTML(p.name)}', ${p.price})">
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </article>
    </div>
  `;
}

// Helper HTML generator for a Pet Adoption Card
function createPetCardHTML(p) {
  let statusClass = "status-available";
  if (p.status === "Adopted") statusClass = "status-adopted";
  else if (p.status === "Looking for Home") statusClass = "status-looking";

  return `
    <div class="col-md-6 col-xl-4">
      <article class="adoption-card">
        <div class="adoption-image">
          <img src="${p.image}" alt="${escapeHTML(p.name)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80';">
          <span class="adoption-status-badge ${statusClass}">${escapeHTML(p.status)}</span>
        </div>
        <div class="adoption-body">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <h4 class="fw-bold mb-0 text-dark">${escapeHTML(p.name)}</h4>
            <span class="badge bg-light-tint text-primary">${escapeHTML(p.breed || p.species)}</span>
          </div>
          <div class="pet-tags">
            <span><b>Age:</b> ${escapeHTML(p.age)}</span>
            <span><b>Gender:</b> ${escapeHTML(p.gender)}</span>
          </div>
          <div class="pet-location-line">
            <i class="bi bi-geo-alt-fill"></i> ${escapeHTML(p.location)}
          </div>
          <p class="text-muted small mb-2">${escapeHTML(p.description)}</p>
          ${p.story ? `<div class="story-snippet"><i class="bi bi-quote me-1"></i>${escapeHTML(p.story)}</div>` : ""}
          <div class="d-flex gap-2 mt-auto pt-2">
            <button class="btn btn-outline-primary btn-sm flex-grow-1" onclick="openPetModal('${p.id}')">
              <i class="bi bi-info-circle me-1"></i> View Story
            </button>
            ${p.status !== "Adopted" ? `
              <button class="btn btn-primary btn-sm flex-grow-1" onclick="openPetModal('${p.id}', true)">
                Adopt Now
              </button>
            ` : `
              <button class="btn btn-secondary btn-sm flex-grow-1" disabled>
                Adopted
              </button>
            `}
          </div>
        </div>
      </article>
    </div>
  `;
}

// Products Renderer (Separated Home and Portal for robust independent filtering)
function renderHomeProducts() {
  const sInput = $("#homeProductSearch");
  const cSelect = $("#homeProductCategory");
  const sortSelect = $("#homeProductSort");

  const q = (sInput?.value || "").toLowerCase().trim();
  const cat = cSelect?.value || "All";
  const sort = sortSelect?.value || "default";

  let list = (state.products || DEFAULT_PRODUCTS).filter(p => {
    const matchCat = cat === "All" || p.category === cat;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  else if (sort === "high") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  const homeGrid = $("#homeProductsGrid");
  if (homeGrid) {
    homeGrid.innerHTML = list.length ? list.map(createProductCardHTML).join("") : `<div class="col-12 empty-state"><i class="bi bi-search"></i><h5>No products match your search.</h5></div>`;
  }
}

function renderPortalProducts() {
  const sInput = $("#productSearch");
  const cSelect = $("#productCategory");
  const sortSelect = $("#productSort");

  const q = (sInput?.value || "").toLowerCase().trim();
  const cat = cSelect?.value || "All";
  const sort = sortSelect?.value || "default";

  let list = (state.products || DEFAULT_PRODUCTS).filter(p => {
    const matchCat = cat === "All" || p.category === cat;
    const matchQ = !q || p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (sort === "low") list.sort((a, b) => a.price - b.price);
  else if (sort === "high") list.sort((a, b) => b.price - a.price);
  else if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  else if (sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

  const portalGrid = $("#productsGrid");
  if (portalGrid) {
    portalGrid.innerHTML = list.length ? list.map(createProductCardHTML).join("") : `<div class="col-12 empty-state"><i class="bi bi-search"></i><h5>No products match your search.</h5></div>`;
  }
}

function renderProducts() {
  renderHomeProducts();
  renderPortalProducts();
}

// Pet Adoption Showcase Renderer (Separated Home and Portal)
let currentFilterSpecies = "All";
let currentHomeFilterSpecies = "All";

function renderHomeAdoption() {
  const activeSpecies = currentHomeFilterSpecies || "All";
  const statusFilterEl = $("#homePetStatusFilter");
  const status = statusFilterEl?.value || "All";

  let list = (state.pets || DEFAULT_PETS).filter(p => {
    const speciesMatch = activeSpecies === "All" || (p.species && p.species.toLowerCase() === activeSpecies.toLowerCase()) || (p.type && p.type.toLowerCase() === activeSpecies.toLowerCase());
    const statusMatch = status === "All" || (p.status && p.status.toLowerCase() === status.toLowerCase());
    return speciesMatch && statusMatch;
  });

  const homeGrid = $("#homeAdoptionGrid");
  if (homeGrid) {
    homeGrid.innerHTML = list.length ? list.map(createPetCardHTML).join("") : `<div class="col-12 empty-state"><i class="bi bi-heartbreak"></i><h5>No adoptable pets found matching this filter.</h5></div>`;
  }
}

function renderPortalAdoption() {
  const activeSpecies = currentFilterSpecies || "All";
  const statusFilterEl = $("#petStatusFilter");
  const status = statusFilterEl?.value || "All";

  let list = (state.pets || DEFAULT_PETS).filter(p => {
    const speciesMatch = activeSpecies === "All" || (p.species && p.species.toLowerCase() === activeSpecies.toLowerCase()) || (p.type && p.type.toLowerCase() === activeSpecies.toLowerCase());
    const statusMatch = status === "All" || (p.status && p.status.toLowerCase() === status.toLowerCase());
    return speciesMatch && statusMatch;
  });

  const portalGrid = $("#adoptionGrid");
  if (portalGrid) {
    portalGrid.innerHTML = list.length ? list.map(createPetCardHTML).join("") : `<div class="col-12 empty-state"><i class="bi bi-heartbreak"></i><h5>No adoptable pets found matching this filter.</h5></div>`;
  }
}

function renderAdoption() {
  renderHomeAdoption();
  renderPortalAdoption();
}

// Pet Details Modal Renderer
function openPetModal(petId, directAdopt = false) {
  const pet = (state.pets || DEFAULT_PETS).find(p => p.id === petId) || (state.pets || DEFAULT_PETS)[0];
  if (!pet) return;

  const modalTitle = $("#petModalTitle");
  const modalBody = $("#petModalBody");
  if (modalTitle) modalTitle.textContent = `${pet.name} — Pet Details & Story`;

  let statusClass = "status-available";
  if (pet.status === "Adopted") statusClass = "status-adopted";
  else if (pet.status === "Looking for Home") statusClass = "status-looking";

  if (modalBody) {
    modalBody.innerHTML = `
      <div class="row g-4 align-items-center">
        <div class="col-md-5">
          <div class="rounded-4 overflow-hidden shadow-sm" style="height: 280px;">
            <img src="${pet.image}" alt="${escapeHTML(pet.name)}" class="w-100 h-100 object-fit-cover" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80';">
          </div>
        </div>
        <div class="col-md-7">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <h3 class="fw-bold mb-0">${escapeHTML(pet.name)}</h3>
            <span class="adoption-status-badge ${statusClass}">${escapeHTML(pet.status)}</span>
          </div>
          <div class="pet-tags mb-3">
            <span><b>Species:</b> ${escapeHTML(pet.species || pet.type)}</span>
            <span><b>Breed:</b> ${escapeHTML(pet.breed || "Mixed")}</span>
            <span><b>Age:</b> ${escapeHTML(pet.age || "Young")}</span>
            <span><b>Gender:</b> ${escapeHTML(pet.gender || "Not specified")}</span>
          </div>
          <p class="text-muted mb-2"><i class="bi bi-geo-alt-fill text-primary me-1"></i> <b>Location:</b> ${escapeHTML(pet.location || "FurEver Sanctuary, Karachi")}</p>
          <p class="mb-3">${escapeHTML(pet.description)}</p>
          <div class="p-3 rounded-3 bg-light border">
            <h6 class="fw-bold text-primary mb-1"><i class="bi bi-stars"></i> Rescue & Journey Story</h6>
            <p class="small text-muted mb-0">${escapeHTML(pet.story || "A loving pet rescued and cared for with passion.")}</p>
          </div>
          <div class="mt-4 d-flex gap-2">
            ${pet.status !== "Adopted" ? `
              <button class="btn btn-primary w-100 py-2" onclick="handleAdoptInquiry('${escapeHTML(pet.name)}')">
                <i class="bi bi-heart-fill me-1"></i> Apply to Adopt ${escapeHTML(pet.name)}
              </button>
            ` : `
              <button class="btn btn-secondary w-100 py-2" disabled>
                Successfully Adopted
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  }

  const modalEl = document.getElementById("petModal");
  if (modalEl) {
    if (window.bootstrap && window.bootstrap.Modal) {
      try {
        const bsModal = bootstrap.Modal.getOrCreateInstance(modalEl);
        bsModal.show();
      } catch (e) {
        modalEl.classList.add("show");
        modalEl.style.display = "block";
      }
    } else {
      modalEl.classList.add("show");
      modalEl.style.display = "block";
    }
  }
}

function closePetModal() {
  const modalEl = document.getElementById("petModal");
  if (modalEl) {
    if (window.bootstrap && window.bootstrap.Modal) {
      try {
        const bsModal = bootstrap.Modal.getInstance(modalEl);
        if (bsModal) bsModal.hide();
      } catch (e) {}
    }
    modalEl.classList.remove("show");
    modalEl.style.display = "none";
    modalEl.setAttribute("aria-hidden", "true");
    modalEl.removeAttribute("aria-modal");
    document.querySelectorAll(".modal-backdrop").forEach(b => b.remove());
    document.body.classList.remove("modal-open");
    document.body.style.removeProperty("overflow");
    document.body.style.removeProperty("padding-right");
  }
}

function handleAdoptInquiry(petName) {
  closePetModal();
  showToast(`Thank you! Your adoption interest for "${escapeHTML(petName)}" has been received.`);
}

// Local Care Locations Renderer
function renderHomeLocations() {
  const sInput = $("#homeLocationSearch");
  const cSelect = $("#homeLocationCategory");

  const q = (sInput?.value || "").toLowerCase().trim();
  const cat = cSelect?.value || "All";

  let list = (state.locations || DEFAULT_LOCATIONS).filter(x => {
    const matchCat = cat === "All" || x.category === cat;
    const matchQ = !q || x.name.toLowerCase().includes(q) || x.address.toLowerCase().includes(q) || x.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const cardHtml = x => `
    <div class="col-md-6 col-xl-4">
      <article class="location-card">
        <img src="${x.image}" alt="${escapeHTML(x.name)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80';">
        <div class="location-body">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="category-badge">${escapeHTML(x.category)}</span>
            <span class="rating-badge"><i class="bi bi-star-fill text-warning me-1"></i>${x.rating || 4.8}</span>
          </div>
          <h5>${escapeHTML(x.name)}</h5>
          <div class="location-line"><i class="bi bi-geo-alt-fill"></i> ${escapeHTML(x.address)}</div>
          <div class="location-line"><i class="bi bi-clock-fill"></i> ${escapeHTML(x.hours)}</div>
          <div class="location-line"><i class="bi bi-telephone-fill"></i> <a href="tel:${escapeHTML(x.phone.replace(/\\s/g, ''))}">${escapeHTML(x.phone)}</a></div>
          <div class="service-tags">
            ${(x.services || []).map(s => `<span>${escapeHTML(s)}</span>`).join("")}
          </div>
          <button class="btn btn-outline-primary btn-sm mt-3 w-100" onclick="showToast('Contacting ${escapeHTML(x.name)} at ${escapeHTML(x.phone)}')">
            <i class="bi bi-telephone-fill me-1"></i> Call Clinic
          </button>
        </div>
      </article>
    </div>
  `;

  const homeGrid = $("#homeLocationsGrid");
  if (homeGrid) {
    homeGrid.innerHTML = list.length ? list.map(cardHtml).join("") : `<div class="col-12 empty-state"><i class="bi bi-geo-alt"></i><h5>No care locations found in this area.</h5></div>`;
  }
}

function renderPortalLocations() {
  const sInput = $("#locationSearch");
  const cSelect = $("#locationCategory");

  const q = (sInput?.value || "").toLowerCase().trim();
  const cat = cSelect?.value || "All";

  let list = (state.locations || DEFAULT_LOCATIONS).filter(x => {
    const matchCat = cat === "All" || x.category === cat;
    const matchQ = !q || x.name.toLowerCase().includes(q) || x.address.toLowerCase().includes(q) || x.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const cardHtml = x => `
    <div class="col-md-6 col-xl-4">
      <article class="location-card">
        <img src="${x.image}" alt="${escapeHTML(x.name)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?auto=format&fit=crop&w=800&q=80';">
        <div class="location-body">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <span class="category-badge">${escapeHTML(x.category)}</span>
            <span class="rating-badge"><i class="bi bi-star-fill text-warning me-1"></i>${x.rating || 4.8}</span>
          </div>
          <h5>${escapeHTML(x.name)}</h5>
          <div class="location-line"><i class="bi bi-geo-alt-fill"></i> ${escapeHTML(x.address)}</div>
          <div class="location-line"><i class="bi bi-clock-fill"></i> ${escapeHTML(x.hours)}</div>
          <div class="location-line"><i class="bi bi-telephone-fill"></i> <a href="tel:${escapeHTML(x.phone.replace(/\\s/g, ''))}">${escapeHTML(x.phone)}</a></div>
          <div class="service-tags">
            ${(x.services || []).map(s => `<span>${escapeHTML(s)}</span>`).join("")}
          </div>
          <button class="btn btn-outline-primary btn-sm mt-3 w-100" onclick="showToast('Contacting ${escapeHTML(x.name)} at ${escapeHTML(x.phone)}')">
            <i class="bi bi-telephone-fill me-1"></i> Call Clinic
          </button>
        </div>
      </article>
    </div>
  `;

  const portalGrid = $("#locationsGrid");
  if (portalGrid) {
    portalGrid.innerHTML = list.length ? list.map(cardHtml).join("") : `<div class="col-12 empty-state"><i class="bi bi-geo-alt"></i><h5>No care locations found in this area.</h5></div>`;
  }
}

function renderLocations() {
  renderHomeLocations();
  renderPortalLocations();
}

// Video Guides Renderer
function renderHomeVideos() {
  const sInput = $("#homeVideoSearch");
  const cSelect = $("#homeVideoCategory");

  const q = (sInput?.value || "").toLowerCase().trim();
  const cat = cSelect?.value || "All";

  let list = (state.videos || DEFAULT_VIDEOS).filter(x => {
    const matchCat = cat === "All" || x.category === cat;
    const matchQ = !q || x.title.toLowerCase().includes(q) || x.description.toLowerCase().includes(q) || x.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const cardHtml = x => `
    <div class="col-md-6 col-xl-3">
      <article class="video-card">
        <div class="video-thumb">
          <img src="${x.thumbnail}" alt="${escapeHTML(x.title)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80';">
          <span><i class="bi bi-play-fill"></i></span>
        </div>
        <div class="video-body">
          <span class="category-badge mb-2">${escapeHTML(x.category)}</span>
          <h5 class="fw-bold">${escapeHTML(x.title)}</h5>
          <p class="text-muted small">${escapeHTML(x.description)}</p>
          <a href="${x.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm mt-auto">
            <i class="bi bi-play-circle-fill me-1"></i> Watch Video
          </a>
        </div>
      </article>
    </div>
  `;

  const homeGrid = $("#homeVideosGrid");
  if (homeGrid) {
    homeGrid.innerHTML = list.length ? list.map(cardHtml).join("") : `<div class="col-12 empty-state"><i class="bi bi-play-circle"></i><h5>No videos match your query.</h5></div>`;
  }
}

function renderPortalVideos() {
  const sInput = $("#videoSearch");
  const cSelect = $("#videoCategory");

  const q = (sInput?.value || "").toLowerCase().trim();
  const cat = cSelect?.value || "All";

  let list = (state.videos || DEFAULT_VIDEOS).filter(x => {
    const matchCat = cat === "All" || x.category === cat;
    const matchQ = !q || x.title.toLowerCase().includes(q) || x.description.toLowerCase().includes(q) || x.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const cardHtml = x => `
    <div class="col-md-6 col-xl-3">
      <article class="video-card">
        <div class="video-thumb">
          <img src="${x.thumbnail}" alt="${escapeHTML(x.title)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80';">
          <span><i class="bi bi-play-fill"></i></span>
        </div>
        <div class="video-body">
          <span class="category-badge mb-2">${escapeHTML(x.category)}</span>
          <h5 class="fw-bold">${escapeHTML(x.title)}</h5>
          <p class="text-muted small">${escapeHTML(x.description)}</p>
          <a href="${x.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-primary btn-sm mt-auto">
            <i class="bi bi-play-circle-fill me-1"></i> Watch Video
          </a>
        </div>
      </article>
    </div>
  `;

  const portalGrid = $("#videosGrid");
  if (portalGrid) {
    portalGrid.innerHTML = list.length ? list.map(cardHtml).join("") : `<div class="col-12 empty-state"><i class="bi bi-play-circle"></i><h5>No videos match your query.</h5></div>`;
  }
}

function renderVideos() {
  renderHomeVideos();
  renderPortalVideos();
}

// Doctors Showcase & Booking
function renderDoctors() {
  const docs = state.doctors && state.doctors.length ? state.doctors : DEFAULT_DOCTORS;

  const cardHtml = d => `
    <div class="col-md-6 col-xl-4">
      <article class="doctor-card">
        <div class="doctor-avatar-wrap">
          <img src="${d.image}" alt="${escapeHTML(d.name)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80';">
        </div>
        <div class="doctor-info">
          <h5 class="fw-bold">${escapeHTML(d.name)}</h5>
          <span class="badge bg-light-tint text-primary mb-1">${escapeHTML(d.specialization)}</span>
          <p class="text-muted small">${escapeHTML(d.description)}</p>
          <div class="doctor-meta mb-2"><b>Clinic:</b> ${escapeHTML(d.clinic)}</div>
          <div class="doctor-days">
            ${(d.days || []).map(day => `<span>${escapeHTML(day.slice(0, 3))}</span>`).join("")}
          </div>
          <button class="btn btn-primary btn-sm w-100 mt-2" onclick="selectDoctorForBooking('${d.id}')">
            <i class="bi bi-calendar-check me-1"></i> Book Consultation
          </button>
        </div>
      </article>
    </div>
  `;

  const homeGrid = $("#homeDoctorsGrid");
  if (homeGrid) homeGrid.innerHTML = docs.map(cardHtml).join("");
  const portalGrid = $("#doctorsGrid");
  if (portalGrid) portalGrid.innerHTML = docs.map(cardHtml).join("");

  populateDoctorSelects();
}

function populateDoctorSelects() {
  const homeDocSel = $("#homeDoctorSelect");
  const docSel = $("#doctorSelect");
  const docs = state.doctors && state.doctors.length ? state.doctors : DEFAULT_DOCTORS;

  const opts = docs.map(d => `<option value="${d.id}">${escapeHTML(d.name)} — ${escapeHTML(d.specialization)}</option>`).join("");
  if (homeDocSel) {
    homeDocSel.innerHTML = opts;
    updateHomeSlots();
  }
  if (docSel) {
    docSel.innerHTML = opts;
    updateSlots();
  }
}

function selectDoctorForBooking(docId) {
  const isPortal = $("#portal")?.classList.contains("active-page");
  if (isPortal) {
    showView("doctors");
    const sel = $("#doctorSelect");
    if (sel) {
      sel.value = docId;
      updateSlots();
    }
    document.getElementById("bookerCard")?.scrollIntoView({ behavior: "smooth" });
  } else {
    scrollToSection("homeDoctorsSection");
    const sel = $("#homeDoctorSelect");
    if (sel) {
      sel.value = docId;
      updateHomeSlots();
    }
    document.getElementById("homeBookerCard")?.scrollIntoView({ behavior: "smooth" });
  }
  const docs = state.doctors && state.doctors.length ? state.doctors : DEFAULT_DOCTORS;
  const doc = docs.find(d => d.id === docId);
  showToast(`Selected ${doc ? doc.name : "Doctor"}. Please pick your date and available time slot.`);
}

function updateHomeSlots() {
  const docId = $("#homeDoctorSelect")?.value;
  const slotSel = $("#homeSlotSelect");
  if (!slotSel) return;
  const docs = state.doctors && state.doctors.length ? state.doctors : DEFAULT_DOCTORS;
  const doc = docs.find(d => d.id === docId) || docs[0];
  const slots = doc?.slots || ["09:00 AM", "11:00 AM", "02:00 PM", "04:30 PM"];
  slotSel.innerHTML = slots.map(s => `<option value="${s}">${s}</option>`).join("");
}

function updateSlots() {
  const docId = $("#doctorSelect")?.value;
  const slotSel = $("#slotSelect");
  if (!slotSel) return;
  const docs = state.doctors && state.doctors.length ? state.doctors : DEFAULT_DOCTORS;
  const doc = docs.find(d => d.id === docId) || docs[0];
  const slots = doc?.slots || ["09:00 AM", "11:00 AM", "02:00 PM", "04:30 PM"];
  slotSel.innerHTML = slots.map(s => `<option value="${s}">${s}</option>`).join("");
}

// Medical History & Treatments
function renderMedical() {
  const content = $("#medicalGrid");
  if (!content) return;
  const q = ($("#medicalSearch")?.value || "").toLowerCase().trim();
  const listData = state.medical && state.medical.length ? state.medical : DEFAULT_MEDICAL;

  let list = listData.filter(m => {
    return !q || (m.pet && m.pet.toLowerCase().includes(q)) || (m.owner && m.owner.toLowerCase().includes(q)) || (m.doctor && m.doctor.toLowerCase().includes(q)) || (m.diagnosis && m.diagnosis.toLowerCase().includes(q)) || (m.reason && m.reason.toLowerCase().includes(q));
  });

  content.innerHTML = list.length ? list.map(m => `
    <div class="col-md-6 col-xl-4">
      <article class="medical-card">
        <div class="medical-header">
          <div>
            <span class="category-badge mb-1">${escapeHTML(m.date)}</span>
            <h5 class="fw-bold"><i class="bi bi-journal-medical text-primary me-1"></i>${escapeHTML(m.pet)}</h5>
          </div>
          <span class="follow-up-badge">Follow-up: ${escapeHTML(m.followUp || "Routine")}</span>
        </div>
        <div class="medical-item"><b>Owner:</b> ${escapeHTML(m.owner)}</div>
        <div class="medical-item"><b>Doctor:</b> ${escapeHTML(m.doctor)}</div>
        <div class="medical-item"><b>Reason:</b> ${escapeHTML(m.reason)}</div>
        <div class="diagnosis-badge">${escapeHTML(m.diagnosis)}</div>
        <div class="medical-item"><b>Treatment:</b> ${escapeHTML(m.treatment)}</div>
        <p class="text-muted small mt-2 mb-0">${escapeHTML(m.notes)}</p>
      </article>
    </div>
  `).join("") : `<div class="col-12 empty-state"><i class="bi bi-journal-x"></i><h5>No clinical records found.</h5></div>`;
}

function renderTreatments() {
  const content = $("#treatmentsGrid");
  if (!content) return;
  const listData = state.treatments && state.treatments.length ? state.treatments : DEFAULT_TREATMENTS;

  content.innerHTML = listData.map(t => {
    let statusClass = "status-completed";
    if (t.status === "Follow-up due") statusClass = "status-followup";
    else if (t.status === "In progress") statusClass = "status-inprogress";
    else if (t.status === "Recovering") statusClass = "status-recovering";

    return `
      <div class="col-md-6 col-xl-4">
        <article class="treatment-card">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="category-badge">${escapeHTML(t.date)}</span>
            <span class="status-badge ${statusClass}">${escapeHTML(t.status)}</span>
          </div>
          <h5 class="fw-bold mb-1">${escapeHTML(t.treatment)}</h5>
          <p class="mb-2"><b><i class="bi bi-heart-pulse text-primary me-1"></i>${escapeHTML(t.pet)}</b> · <span class="text-muted">${escapeHTML(t.doctor)}</span></p>
          <p class="text-muted small mb-0">${escapeHTML(t.notes)}</p>
        </article>
      </div>
    `;
  }).join("");
}

// Appointments Overview
function renderAppointments() {
  const content = $("#appointmentsContent");
  if (!content) return;

  let bookedCustom = [];
  try {
    bookedCustom = JSON.parse(localStorage.getItem(APPOINTMENTS_STORAGE_KEY) || "[]");
  } catch (e) {}

  const sourceAppts = state.appointments && state.appointments.length ? state.appointments : DEFAULT_APPOINTMENTS;

  const allBooked = [
    ...sourceAppts.filter(s => s.status === "Booked"),
    ...bookedCustom.map((b, i) => ({
      id: `local-${i}`,
      doctor: b.doctor,
      clinic: b.clinic || "Local Clinic",
      time: b.slot,
      date: b.date,
      pet: `${b.petName || "Pet"} (${b.ownerName || "Parent"})`,
      status: "Booked"
    }))
  ];

  const allAvailable = sourceAppts.filter(s => s.status === "Available");

  content.innerHTML = `
    <div class="col-lg-6">
      <div class="content-card h-100">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h4 class="fw-bold mb-0"><i class="bi bi-calendar2-check-fill text-primary me-2"></i>Booked Appointments</h4>
          <span class="badge bg-primary">${allBooked.length} Booked</span>
        </div>
        <div class="mt-3">
          ${allBooked.length > 0 ? allBooked.map(s => `
            <div class="d-flex justify-content-between align-items-center p-3 mb-2 rounded-3" style="background: #F7F2FF; border: 1px solid rgba(124, 92, 230, .12);">
              <div>
                <b class="text-primary d-block">${escapeHTML(s.time)} ${s.date ? `· ${escapeHTML(s.date)}` : ''}</b>
                <small class="text-muted">${escapeHTML(s.doctor || "Doctor")}</small>
              </div>
              <span class="fw-bold text-end">${escapeHTML(s.pet)}</span>
            </div>
          `).join("") : `<p class="text-muted">No booked appointments yet.</p>`}
        </div>
      </div>
    </div>
    <div class="col-lg-6">
      <div class="content-card h-100">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h4 class="fw-bold mb-0"><i class="bi bi-clock-history text-primary me-2"></i>Available Open Slots</h4>
          <span class="badge bg-light-tint text-primary">${allAvailable.length} Open</span>
        </div>
        <div class="mt-3">
          ${allAvailable.map(s => `
            <div class="d-flex justify-content-between align-items-center p-3 mb-2 rounded-3" style="background: #FAF8FD; border: 1px solid rgba(124, 92, 230, .15);">
              <div>
                <b class="text-primary d-block">${escapeHTML(s.time)}</b>
                <small class="text-muted">${escapeHTML(s.doctor || "General Practice")}</small>
              </div>
              <button class="btn btn-outline-primary btn-sm" onclick="showView('doctors')">Book Now</button>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `;
}

// Dashboard & Profiles
function renderDashboard() {
  const title = $("#dashboardTitle");
  const sub = $("#dashboardSubtitle");
  const content = $("#dashboardContent");
  if (!title || !content) return;

  const roleIcons = {
    owner: '<i class="bi bi-person-heart text-primary fs-3"></i>',
    vet: '<i class="bi bi-heart-pulse-fill text-primary fs-3"></i>',
    shelter: '<i class="bi bi-house-heart-fill text-primary fs-3"></i>'
  };
  const avatar = $("#sidebarAvatar");
  if (avatar) avatar.innerHTML = roleIcons[state.role] || '<i class="bi bi-person-fill text-primary fs-3"></i>';
  title.textContent = `Hello, ${state.name || "Pet Friend"}!`;
  const nameEl = $("#sidebarName");
  if (nameEl) nameEl.textContent = state.name || "Friend";

  if (state.role === "owner") {
    if (sub) sub.textContent = "Your pet care journey is ready whenever you are.";
    content.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-suit-heart-fill text-primary"></i></div><b>${state.pet?.name || "1"}</b><small>Pet Profile</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-bag-heart-fill text-primary"></i></div><b>${state.products?.length || 24}</b><small>Products Available</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-heart-pulse-fill text-primary"></i></div><b>${state.doctors?.length || 6}</b><small>Doctors Ready</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-house-heart-fill text-primary"></i></div><b>${state.pets?.length || 10}</b><small>Adoptable Pets</small></div>
      </div>
      <div class="dashboard-banner">
        <h3>${state.pet ? `Take great care of ${escapeHTML(state.pet.name)}!` : "Your pet deserves forever love."}</h3>
        <p>Explore feeding guides, pet products, local clinics, grooming videos, and book trusted veterinarians all from your portal.</p>
        <button class="btn btn-primary-soft fw-bold" onclick="showView('petForm')">${state.pet ? "Update Pet Information" : "Add Pet Information"} <i class="bi bi-pencil-square ms-1"></i></button>
        <div class="banner-pet"><i class="bi bi-heart-pulse-fill"></i></div>
      </div>
      <div class="quick-grid">
        <a href="#" class="quick-link" onclick="showView('products');return false"><span><i class="bi bi-bag-heart-fill text-primary"></i></span>Pet Shop</a>
        <a href="#" class="quick-link" onclick="showView('adoption');return false"><span><i class="bi bi-heart-fill text-primary"></i></span>Pet Adoption</a>
        <a href="#" class="quick-link" onclick="showView('doctors');return false"><span><i class="bi bi-heart-pulse-fill text-primary"></i></span>Book a Vet</a>
        <a href="#" class="quick-link" onclick="showView('locations');return false"><span><i class="bi bi-geo-alt-fill text-primary"></i></span>Find Local Care</a>
      </div>
    `;
  } else if (state.role === "vet") {
    if (sub) sub.textContent = "Your veterinary appointments and medical journals are ready.";
    content.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-heart-pulse-fill text-primary"></i></div><b>${escapeHTML(state.vet?.specialization || "Veterinarian")}</b><small>Specialization</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-calendar2-check-fill text-primary"></i></div><b>${state.appointments?.filter(s => s.status === "Booked").length || 3}</b><small>Booked Slots</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-clock-history text-primary"></i></div><b>${state.appointments?.filter(s => s.status === "Available").length || 3}</b><small>Open Slots</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-journal-medical text-primary"></i></div><b>${state.medical?.length || 8}</b><small>Medical Cases</small></div>
      </div>
      <div class="dashboard-banner">
        <h3>Care coordination made simpler.</h3>
        <p>Review your professional profile, manage display appointment slots, and access patient medical records.</p>
        <button class="btn btn-primary-soft fw-bold" onclick="showView('appointments')">View Schedule Slots <i class="bi bi-calendar2-week ms-1"></i></button>
        <div class="banner-pet"><i class="bi bi-heart-pulse-fill"></i></div>
      </div>
      <div class="quick-grid">
        <a href="#" class="quick-link" onclick="showView('appointments');return false"><span><i class="bi bi-calendar2-week-fill text-primary"></i></span>Appointments</a>
        <a href="#" class="quick-link" onclick="showView('medical');return false"><span><i class="bi bi-journal-medical text-primary"></i></span>Medical Records</a>
        <a href="#" class="quick-link" onclick="showView('products');return false"><span><i class="bi bi-bag-heart-fill text-primary"></i></span>Pet Products</a>
        <a href="#" class="quick-link" onclick="showView('locations');return false"><span><i class="bi bi-geo-alt-fill text-primary"></i></span>Directory</a>
      </div>
    `;
  } else {
    if (sub) sub.textContent = "Help more pets connect with their loving forever families.";
    content.innerHTML = `
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-house-heart-fill text-primary"></i></div><b>${state.pets?.length || 10}</b><small>Adoptable Pets</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-heart-fill text-primary"></i></div><b>${state.pets?.filter(p => p.status === "Adopted").length || 3}</b><small>Happy Adoptions</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-stars text-primary"></i></div><b>${state.pets?.filter(p => p.status === "Available").length || 5}</b><small>Looking for Homes</small></div>
        <div class="stat-card"><div class="stat-icon"><i class="bi bi-calendar-event-fill text-primary"></i></div><b>${state.events?.length || 3}</b><small>Events</small></div>
      </div>
      <div class="dashboard-banner">
        <h3>Every pet deserves a forever home.</h3>
        <p>Showcase adoptable pets, celebrate heartwarming rescue stories, and organize community pet wellness events.</p>
        <button class="btn btn-primary-soft fw-bold" onclick="showView('adoption')">Meet Adoptable Pets <i class="bi bi-heart ms-1"></i></button>
        <div class="banner-pet"><i class="bi bi-house-heart-fill"></i></div>
      </div>
      <div class="quick-grid">
        <a href="#" class="quick-link" onclick="showView('adoption');return false"><span><i class="bi bi-heart-fill text-primary"></i></span>Adoptable Pets</a>
        <a href="#" class="quick-link" onclick="showView('stories');return false"><span><i class="bi bi-stars text-primary"></i></span>Success Stories</a>
        <a href="#" class="quick-link" onclick="showView('events');return false"><span><i class="bi bi-calendar-event-fill text-primary"></i></span>Shelter Events</a>
        <a href="#" class="quick-link" onclick="showView('shelterContact');return false"><span><i class="bi bi-building-fill text-primary"></i></span>Shelter Contact</a>
      </div>
    `;
  }
}

function renderPetProfile() {
  const p = state.pet || { name: "Bella", species: "Dog", breed: "Golden Retriever", age: "2", gender: "Female", vaccines: "DHPP core vaccines and rabies boosters up to date.", image: null };
  const avatar = p.image ? `<img src="${p.image}" alt="${escapeHTML(p.name)}'s photo" onerror="this.onerror=null;this.parentElement.innerHTML='<i class=\\'bi bi-heart-pulse text-primary\\'></i>';">` : '<i class="bi bi-suit-heart-fill text-primary"></i>';
  const container = $("#petProfileContent");
  if (!container) return;

  container.innerHTML = `
    <div class="page-intro">
      <div>
        <span class="eyebrow">PET CARE PROFILE</span>
        <h2>${escapeHTML(p.name)}'s Profile</h2>
        <p>Saved on this device using LocalStorage — no backend required.</p>
      </div>
    </div>
    <div class="profile-hero">
      <div class="profile-avatar">${avatar}</div>
      <div>
        <h3 class="fw-bold mb-1">${escapeHTML(p.name)}</h3>
        <p class="text-muted mb-0">${escapeHTML(p.species)} ${p.breed ? "• " + escapeHTML(p.breed) : ""}</p>
      </div>
    </div>
    <div class="profile-meta">
      <div><small>Species</small><b>${escapeHTML(p.species)}</b></div>
      <div><small>Breed</small><b>${escapeHTML(p.breed || "Not specified")}</b></div>
      <div><small>Age</small><b>${escapeHTML(String(p.age))} Years</b></div>
      <div><small>Gender</small><b>${escapeHTML(p.gender || "Female")}</b></div>
      <div style="grid-column: span 2"><small>Vaccination Information</small><b>${escapeHTML(p.vaccines || "Fully up to date")}</b></div>
    </div>
  `;
}

function prefillPetForm() {
  const p = state.pet || { name: "Bella", species: "Dog", breed: "Golden Retriever", age: "2", gender: "Female", vaccines: "DHPP and rabies vaccines updated." };
  pendingPetPhoto = p?.image || null;
  const petName = $("#petName"), petSpecies = $("#petSpecies"), petBreed = $("#petBreed"), petAge = $("#petAge"), petGender = $("#petGender"), petVaccines = $("#petVaccines");
  if (petName) petName.value = p?.name || "";
  if (petSpecies) petSpecies.value = p?.species || "Dog";
  if (petBreed) petBreed.value = p?.breed || "";
  if (petAge) petAge.value = (p && p.age !== "Not specified") ? p.age : "2";
  if (petGender && p?.gender) petGender.value = p.gender;
  if (petVaccines) petVaccines.value = p?.vaccines || "";
  const preview = $("#petPhotoPreview");
  if (preview) preview.innerHTML = p?.image ? `<img src="${p.image}" alt="Pet photo preview" onerror="this.onerror=null;this.parentElement.innerHTML='<i class=\\'bi bi-image\\'></i>';">` : '<i class="bi bi-image"></i>';
  const errEl = $("#petPhotoError");
  if (errEl) errEl.textContent = "";
}

function prefillVetForm() {
  const v = state.vet || {
    name: (state.name ? (state.name.startsWith("Dr.") ? state.name : "Dr. " + state.name) : "Dr. Ayesha Khan"),
    specialization: "Small Animal Medicine & Surgery",
    contact: state.email || "+92 300 1234567",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
  };
  const vName = $("#vetName"), vSpec = $("#vetSpecialization"), vContact = $("#vetContact"), vImage = $("#vetImage");
  if (vName) vName.value = v.name || "";
  if (vSpec) vSpec.value = v.specialization || "Small Animal Medicine & Surgery";
  if (vContact) vContact.value = v.contact || "";
  if (vImage) vImage.value = v.image || "";
}

function renderVet() {
  const v = state.vet || {
    name: (state.name ? (state.name.startsWith("Dr.") ? state.name : "Dr. " + state.name) : "Dr. Ayesha Khan"),
    specialization: "Small Animal Medicine & Surgery",
    contact: state.email || "+92 300 1234567 · ayesha.vet@example.com",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
  };
  const container = $("#vetProfileContent");
  if (!container) return;

  container.innerHTML = `
    <div class="page-intro">
      <div>
        <span class="eyebrow">VETERINARIAN PROFILE</span>
        <h2>${escapeHTML(v.name)}</h2>
        <p>Verified clinical profile for your active portal session.</p>
      </div>
      <button class="btn btn-outline-primary btn-sm" onclick="showView('vetForm')">
        <i class="bi bi-pencil-square me-1"></i> Edit Profile
      </button>
    </div>
    <div class="profile-hero">
      <div class="profile-avatar">
        ${v.image && v.image.startsWith("http") ? `<img src="${v.image}" alt="${escapeHTML(v.name)}" onerror="this.onerror=null;this.parentElement.innerHTML='<i class=\\'bi bi-heart-pulse-fill text-primary\\'></i>';">` : '<i class="bi bi-heart-pulse-fill text-primary"></i>'}
      </div>
      <div>
        <h3 class="fw-bold mb-1">${escapeHTML(v.name)}</h3>
        <span class="badge bg-light-tint text-primary mb-2">${escapeHTML(v.specialization)}</span>
        <p class="text-muted mb-0"><i class="bi bi-telephone-fill text-primary me-1"></i> ${escapeHTML(v.contact)}</p>
      </div>
    </div>
    <div class="row g-4 mb-4">
      <div class="col-md-4">
        <div class="content-card text-center p-3">
          <i class="bi bi-award-fill text-primary fs-2 mb-2"></i>
          <h4 class="fw-bold text-dark mb-1">9+ Years</h4>
          <small class="text-muted">Clinical Experience</small>
        </div>
      </div>
      <div class="col-md-4">
        <div class="content-card text-center p-3">
          <i class="bi bi-check-circle-fill text-primary fs-2 mb-2"></i>
          <h4 class="fw-bold text-dark mb-1">3,800+</h4>
          <small class="text-muted">Cases Resolved</small>
        </div>
      </div>
      <div class="col-md-4">
        <div class="content-card text-center p-3">
          <i class="bi bi-star-fill text-warning fs-2 mb-2"></i>
          <h4 class="fw-bold text-dark mb-1">4.9 / 5.0</h4>
          <small class="text-muted">Patient Care Rating</small>
        </div>
      </div>
    </div>
    <div class="content-card">
      <h5 class="fw-bold mb-3"><i class="bi bi-clock-history text-primary me-2"></i>Practice Timings &amp; Clinic Location</h5>
      <p class="mb-2"><b>Primary Hospital:</b> Paws &amp; Wellness Veterinary Clinic · Clifton Block 5, Karachi</p>
      <p class="mb-2"><b>Consultation Schedule:</b> Monday, Wednesday, Friday &amp; Saturday (09:00 AM – 05:00 PM)</p>
      <p class="mb-4 text-muted small">Specialized in companion pet internal medicine, preventive inoculations, and geriatric health management.</p>
      <div class="d-flex gap-2 flex-wrap">
        <button class="btn btn-primary" onclick="showView('appointments')">
          <i class="bi bi-calendar2-week me-1"></i> Manage Appointment Slots
        </button>
        <button class="btn btn-outline-primary" onclick="showView('medical')">
          <i class="bi bi-clipboard2-pulse me-1"></i> View Patient Medical Records
        </button>
      </div>
    </div>
  `;
}

function renderFeeding() {
  const cards = [
    ["bi-heart-fill", "Puppies", "3–4 small meals daily", "Support rapid bone, brain, and muscle development with nutrient-rich kibble."],
    ["bi-suit-heart-fill", "Adult Dogs", "1–2 measured meals", "Maintain healthy weight with balanced protein portions and scheduled exercise."],
    ["bi-stars", "Cats & Kittens", "Regular small portions", "Provide taurine-rich moisture wet food and continuous clean water bowls."],
    ["bi-cup-hot-fill", "Hydration Reminder", "Fresh Water 24/7", "Change drinking water twice daily to promote urinary and kidney health."]
  ];
  const container = $("#feedingCards");
  if (!container) return;
  container.innerHTML = cards.map(c => `
    <div class="col-md-6 col-xl-3">
      <div class="content-card feed-card h-100 text-center">
        <div class="feed-icon mb-3"><i class="bi ${c[0]} fs-1 text-primary"></i></div>
        <h5 class="mt-2 fw-bold">${c[1]}</h5>
        <b class="text-primary">${c[2]}</b>
        <p class="text-muted mt-2 mb-0 small">${c[3]}</p>
      </div>
    </div>
  `).join("");
}

function renderEmergency() {
  const container = $("#emergencyGrid");
  if (!container) return;
  const list = state.emergency && state.emergency.length ? state.emergency : DEFAULT_EMERGENCY;

  container.innerHTML = list.map(x => `
    <div class="col-md-6 col-xl-4">
      <div class="content-card emergency-card">
        <span class="contact-type">${escapeHTML(x.type)}</span>
        <h5 class="fw-bold">${escapeHTML(x.name)}</h5>
        <h4 class="text-primary fw-bold">${escapeHTML(x.phone)}</h4>
        <p class="text-muted">${escapeHTML(x.description)}</p>
        <a href="tel:${escapeHTML(x.phone.replace(/\\s/g, ''))}" class="btn btn-outline-danger btn-sm mt-3 w-100">
          <i class="bi bi-telephone-fill me-1"></i> Call Emergency
        </a>
      </div>
    </div>
  `).join("");
}

function renderStories() {
  const container = $("#storiesGrid");
  if (!container) return;
  const list = (state.stories && state.stories.length > 0) ? state.stories : DEFAULT_STORIES;

  container.innerHTML = list.map(x => `
    <div class="col-md-6 col-xl-4">
      <article class="story-card">
        <div class="story-image">
          <img src="${x.image}" alt="${escapeHTML(x.petName || x.title)}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80';">
        </div>
        <div class="story-body">
          <span class="story-badge"><i class="bi bi-heart-fill text-danger me-1"></i> Happily Adopted</span>
          <h5 class="fw-bold text-dark mb-1">${escapeHTML(x.title)}</h5>
          <div class="small text-primary fw-bold mb-2"><i class="bi bi-suit-heart-fill me-1"></i>${escapeHTML(x.petName || "")} (${escapeHTML(x.species || "")})</div>
          ${x.adoptedBy ? `<div class="small text-muted mb-2"><i class="bi bi-house-heart me-1"></i> ${escapeHTML(x.adoptedBy)}</div>` : ""}
          <p class="text-muted small mb-0 mt-auto">${escapeHTML(x.story || x.text)}</p>
        </div>
      </article>
    </div>
  `).join("");
}

function renderEvents() {
  const container = $("#eventsGrid");
  if (!container) return;
  const list = (state.events && state.events.length > 0) ? state.events : DEFAULT_EVENTS;

  container.innerHTML = list.map(x => `
    <div class="col-md-6 col-xl-4">
      <div class="event-card">
        <div class="event-body">
          <span class="event-date">${escapeHTML(x.date)}</span>
          <h5 class="mt-3 fw-bold">${escapeHTML(x.title)}</h5>
          <p class="mb-0 text-muted">${escapeHTML(x.text)}</p>
        </div>
      </div>
    </div>
  `).join("");
}

// Helper HTML generator for Feedback Review Card
function createFeedbackCardHTML(fb) {
  const stars = Array.from({ length: 5 }, (_, i) =>
    `<i class="bi bi-star-fill text-warning" style="font-size: 0.95rem; margin-right: 2px;"></i>`
  ).slice(0, fb.rating || 5).join("");

  return `
    <div class="community-feedback-card">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
        <div class="d-flex align-items-center gap-2">
          <div class="feedback-user-avatar"><i class="bi bi-person-heart text-primary"></i></div>
          <div>
            <h6 class="fw-bold mb-0 text-dark">${escapeHTML(fb.name)}</h6>
            <small class="text-primary fw-bold">${escapeHTML(fb.role || "Pet Parent")}</small>
          </div>
        </div>
        <div class="text-end">
          <div class="star-rating-display">${stars}</div>
          <small class="text-muted" style="font-size: 0.75rem;">${escapeHTML(fb.date || "Recently")}</small>
        </div>
      </div>
      ${fb.petName ? `
        <div class="d-flex align-items-center gap-1 mb-2">
          <span class="badge bg-light text-dark border"><i class="bi bi-suit-heart-fill text-primary me-1"></i>${escapeHTML(fb.petName)}</span>
          ${fb.isNew ? `<span class="feedback-new-badge ms-auto"><i class="bi bi-stars me-1"></i>Just Added</span>` : ""}
        </div>
      ` : ""}
      <div class="mb-2">
        <span class="feedback-tag-pill">${escapeHTML(fb.category || "Care Experience")}</span>
      </div>
      <p class="text-muted small mb-2 fst-italic">"${escapeHTML(fb.message)}"</p>
      <div class="mt-auto pt-2 border-top d-flex justify-content-between align-items-center">
        <small class="text-muted"><i class="bi bi-hand-thumbs-up-fill text-success me-1"></i>Recommends:</small>
        <span class="badge bg-success-subtle text-success fw-bold">${escapeHTML(fb.recommend || "Definitely!")}</span>
      </div>
    </div>
  `;
}

function loadFeedback() {
  try {
    const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
    if (raw) {
      state.feedback = JSON.parse(raw);
    } else {
      state.feedback = [...DEFAULT_FEEDBACK];
    }
  } catch (e) {
    state.feedback = [...DEFAULT_FEEDBACK];
  }
}

function saveFeedbackToStorage() {
  try {
    localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(state.feedback));
  } catch (e) {
    console.warn("Could not save feedback to localStorage", e);
  }
}

function renderFeedback() {
  const list = (state.feedback && state.feedback.length > 0) ? state.feedback : DEFAULT_FEEDBACK;

  const homeContainer = $("#homeCommunityReviewsList");
  if (homeContainer) {
    homeContainer.innerHTML = list.map(createFeedbackCardHTML).join("");
  }
  const homeCount = $("#communityReviewCount");
  if (homeCount) {
    homeCount.textContent = `${list.length} Review${list.length === 1 ? '' : 's'}`;
  }

  const portalContainer = $("#portalCommunityReviewsList");
  if (portalContainer) {
    portalContainer.innerHTML = list.map(createFeedbackCardHTML).join("");
  }
  const portalCount = $("#portalReviewCount");
  if (portalCount) {
    portalCount.textContent = `${list.length} Review${list.length === 1 ? '' : 's'}`;
  }

  updateFeedbackPersonalization();
}

function updateFeedbackPersonalization() {
  // Home banner
  const homeTitle = $("#homeFeedbackUserTitle");
  const homeSub = $("#homeFeedbackUserSub");
  const homeAvatar = $("#homeFeedbackAvatar");
  if (homeTitle && homeSub) {
    if (state.name) {
      homeTitle.textContent = `Welcome back, ${state.name}!`;
      homeSub.textContent = state.pet ? `Linked to ${state.pet.name} (${state.pet.species || 'Pet'}) · Ready for personalized feedback.` : `Personalized profile active. Ready to autofill your information.`;
      if (homeAvatar) homeAvatar.innerHTML = `<i class="bi bi-person-check-fill text-primary"></i>`;
    } else {
      homeTitle.textContent = `Pet Parent Personalization`;
      homeSub.textContent = `Personalize your session to auto-link your pet's profile.`;
      if (homeAvatar) homeAvatar.innerHTML = `<i class="bi bi-heart-pulse-fill text-primary"></i>`;
    }
  }

  // Portal banner
  const portalTitle = $("#portalFeedbackUserTitle");
  const portalSub = $("#portalFeedbackUserSub");
  const portalAvatar = $("#portalFeedbackAvatar");
  if (portalTitle && portalSub) {
    if (state.name) {
      portalTitle.textContent = `${state.name}'s Pet Feedback Profile`;
      portalSub.textContent = state.pet ? `Personalized for ${state.pet.name} (${state.pet.species || 'Pet'}) · Stored on this device.` : `Personalized session active.`;
      if (portalAvatar) portalAvatar.innerHTML = `<i class="bi bi-person-check-fill text-primary"></i>`;
    } else {
      portalTitle.textContent = `Pet Parent Profile`;
      portalSub.textContent = `Your feedback is tailored to your registered pet profile.`;
      if (portalAvatar) portalAvatar.innerHTML = `<i class="bi bi-heart-pulse-fill text-primary"></i>`;
    }
  }
}

function prefillFeedbackForm() {
  if (state.name && $("#feedbackName")) $("#feedbackName").value = state.name;
  if (state.email && $("#feedbackEmail")) $("#feedbackEmail").value = state.email;
  if (state.pet) {
    if ($("#feedbackPetName")) $("#feedbackPetName").value = `${state.pet.name} ${state.pet.breed ? `(${state.pet.breed})` : ''}`.trim();
    if ($("#feedbackRoleType")) {
      if (state.pet.species === "Cat") $("#feedbackRoleType").value = "Cat Parent";
      else if (state.pet.species === "Rabbit") $("#feedbackRoleType").value = "Rabbit / Small Pet Parent";
      else $("#feedbackRoleType").value = "Dog Parent";
    }
  }
  showToast("Synced feedback form with your pet profile!");
}

function autofillHomeFeedback() {
  if (state.name && $("#homeFeedbackName")) $("#homeFeedbackName").value = state.name;
  if (state.email && $("#homeFeedbackEmail")) $("#homeFeedbackEmail").value = state.email;
  if (state.pet) {
    if ($("#homeFeedbackPetName")) $("#homeFeedbackPetName").value = `${state.pet.name} ${state.pet.breed ? `(${state.pet.breed})` : ''}`.trim();
    if ($("#homeFeedbackRole")) {
      if (state.pet.species === "Cat") $("#homeFeedbackRole").value = "Cat Parent";
      else if (state.pet.species === "Rabbit") $("#homeFeedbackRole").value = "Rabbit / Small Pet Parent";
      else $("#homeFeedbackRole").value = "Dog Parent";
    }
  }
  showToast(state.name ? "Synced feedback form with your pet profile!" : "Tip: Fill in the Personalize section above for instant 1-click autofill.");
}

function setupStarRating(groupId, inputId, labelId) {
  const group = document.getElementById(groupId);
  if (!group) return;
  const stars = group.querySelectorAll(".star-btn");
  const input = document.getElementById(inputId);
  const label = document.getElementById(labelId);

  const ratingDescriptions = {
    5: "5.0 · Outstanding Care!",
    4: "4.0 · Great Experience!",
    3: "3.0 · Good / Satisfactory",
    2: "2.0 · Needs Improvement",
    1: "1.0 · Poor Experience"
  };

  function updateStars(val) {
    stars.forEach(btn => {
      const r = parseInt(btn.dataset.rating, 10);
      btn.classList.toggle("active", r <= val);
    });
    if (input) input.value = val;
    if (label) label.innerHTML = `<i class="bi bi-star-fill text-warning me-1"></i>${ratingDescriptions[val] || `${val}.0 Rating`}`;
  }

  stars.forEach(btn => {
    btn.onclick = e => {
      e.preventDefault();
      const val = parseInt(btn.dataset.rating, 10);
      updateStars(val);
    };
    btn.onmouseenter = () => {
      const val = parseInt(btn.dataset.rating, 10);
      stars.forEach(b => {
        const r = parseInt(b.dataset.rating, 10);
        b.classList.toggle("hovered", r <= val);
      });
    };
    btn.onmouseleave = () => {
      stars.forEach(b => b.classList.remove("hovered"));
    };
  });
}

function resetHomeStarRating() {
  const group = document.getElementById("homeStarRatingGroup");
  if (!group) return;
  const stars = group.querySelectorAll(".star-btn");
  stars.forEach(b => b.classList.add("active"));
  const input = document.getElementById("homeFeedbackRating");
  if (input) input.value = "5";
  const label = document.getElementById("homeRatingScoreLabel");
  if (label) label.innerHTML = `<i class="bi bi-star-fill text-warning me-1"></i>5.0 · Outstanding Care!`;
}

function resetPortalStarRating() {
  const group = document.getElementById("portalStarRatingGroup");
  if (!group) return;
  const stars = group.querySelectorAll(".star-btn");
  stars.forEach(b => b.classList.add("active"));
  const input = document.getElementById("feedbackRating");
  if (input) input.value = "5";
  const label = document.getElementById("portalRatingScoreLabel");
  if (label) label.innerHTML = `<i class="bi bi-star-fill text-warning me-1"></i>5.0 · Outstanding Care!`;
}

function renderAll() {
  renderDashboard();
  renderPetProfile();
  renderFeeding();
  renderProducts();
  renderAdoption();
  renderLocations();
  renderVideos();
  renderDoctors();
  renderEmergency();
  renderVet();
  renderAppointments();
  renderMedical();
  renderTreatments();
  renderStories();
  renderEvents();
  renderFeedback();
  updateCartBadge();
}

function escapeHTML(s) {
  return String(s ?? "").replace(/[&<>"']/g, m => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[m]));
}

function showToast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.innerHTML = `<i class="bi bi-info-circle-fill text-primary me-2"></i><span>${msg}</span>`;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3400);
}

function viewCartToast() {
  const count = (typeof state !== 'undefined' && state.cartCount) ? state.cartCount : 0;
  showToast(count > 0 ? `You have ${count} item(s) in your demo cart.` : "Your demo cart is empty.");
}

function updateUserDisplay() {
  const greeting = $("#userGreeting");
  if (greeting) {
    if (state.name) {
      greeting.innerHTML = `<i class="bi bi-person-check-fill me-1"></i>${escapeHTML(state.name)}`;
      greeting.classList.remove("d-none");
    } else {
      greeting.classList.add("d-none");
    }
  }
  const portalBtn = $("#portalBtn");
  if (portalBtn) {
    if (state.name) {
      portalBtn.classList.remove("d-none");
      portalBtn.setAttribute("title", "Open Portal");
      portalBtn.setAttribute("aria-label", "Open Portal");
    } else {
      portalBtn.classList.add("d-none");
    }
  }
  const logoutBtn = $("#logoutBtn");
  const logoutIcon = $("#logoutBtnIcon");
  if (logoutBtn) {
    logoutBtn.setAttribute("title", state.name ? "Switch User / Sign Out" : "Personalize Session");
    logoutBtn.setAttribute("aria-label", state.name ? "Switch User / Sign Out" : "Personalize Session");
  }
  if (logoutIcon) {
    logoutIcon.className = state.name ? "bi bi-box-arrow-right" : "bi bi-person-gear";
  }
  const cartBadge = $("#cartCountBadge");
  if (cartBadge) {
    cartBadge.textContent = state.cartCount || 0;
  }
  updateFeedbackPersonalization();
}

// Mobile Capsule Dropdown functions
function toggleMobileCapsule() {
  const dropdown = $("#mobileCapsuleDropdown");
  if (dropdown) dropdown.classList.toggle("show");
}

function closeMobileCapsule() {
  const dropdown = $("#mobileCapsuleDropdown");
  if (dropdown) dropdown.classList.remove("show");
}

// Global exposure
window.showView = showView;
window.showPage = showPage;
window.scrollToSection = scrollToSection;
window.navigateToHome = navigateToHome;
window.openPortalDirectly = openPortalDirectly;
window.showToast = showToast;
window.viewCartToast = viewCartToast;
window.updateUserDisplay = updateUserDisplay;
window.openPetModal = openPetModal;
window.closePetModal = closePetModal;
window.handleAdoptInquiry = handleAdoptInquiry;
window.selectDoctorForBooking = selectDoctorForBooking;
window.addToCart = addToCart;
window.buyNow = buyNow;
window.toggleMobileCapsule = toggleMobileCapsule;
window.closeMobileCapsule = closeMobileCapsule;
window.renderFeedback = renderFeedback;
window.updateFeedbackPersonalization = updateFeedbackPersonalization;
window.prefillFeedbackForm = prefillFeedbackForm;
window.autofillHomeFeedback = autofillHomeFeedback;
window.resetHomeStarRating = resetHomeStarRating;
window.resetPortalStarRating = resetPortalStarRating;
window.prefillVetForm = prefillVetForm;
window.renderVet = renderVet;

// ==========================================
// 4. EVENT LISTENERS & FORMS
// ==========================================

function enterPortal() {
  updateUserDisplay();
  buildNav();
  showPage("portal");
  showView("dashboard");
  renderAll();
}

// Welcome form
$("#welcomeForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#firstName")?.value?.trim();
  const email = $("#userEmail")?.value?.trim();
  const nameErr = $("#firstNameError");
  const emailErr = $("#userEmailError");

  if (nameErr) nameErr.textContent = "";
  if (emailErr) emailErr.textContent = "";
  $("#firstName")?.classList.remove("is-invalid");
  $("#userEmail")?.classList.remove("is-invalid");

  let ok = true;
  if (!name) {
    if (nameErr) nameErr.textContent = "Please enter your first name.";
    $("#firstName")?.classList.add("is-invalid");
    ok = false;
  }
  if (!email) {
    if (emailErr) emailErr.textContent = "Please enter your email address.";
    $("#userEmail")?.classList.add("is-invalid");
    ok = false;
  } else if (!isValidEmail(email)) {
    if (emailErr) emailErr.textContent = "Please enter a valid email address.";
    $("#userEmail")?.classList.add("is-invalid");
    ok = false;
  }
  if (!ok) return;

  state.name = name;
  state.email = email;
  state.role = $('input[name="role"]:checked')?.value || "owner";

  if (state.role === "vet" && !state.vet) {
    state.vet = {
      name: name.startsWith("Dr.") ? name : `Dr. ${name}`,
      specialization: "Small Animal Medicine & Surgery",
      contact: email || "+92 300 1234567",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
    };
  }

  saveUserToStorage();
  updateFeedbackPersonalization();
  showToast(`Welcome, ${name}! Your profile is ready.`);
  enterPortal();
});

// Logout / Change User
$("#logoutBtn")?.addEventListener("click", () => {
  if (state.name) {
    clearUserStorage();
    state.name = "";
    state.email = "";
    state.role = "owner";
    state.pet = null;
    state.vet = null;
    state.cartCount = 0;
    $("#welcomeForm")?.reset();
    $("#userGreeting")?.classList.add("d-none");
    $("#portalBtn")?.classList.add("d-none");
    updateCartBadge();
    updateFeedbackPersonalization();
    showPage("home");
    showToast("Signed out. Switched to public view.");
  } else {
    scrollToSection("getStarted");
  }
});

// Mobile menu toggle
$("#menuToggle")?.addEventListener("click", () => {
  $("#sidebar")?.classList.toggle("open");
  $("#sidebarBackdrop")?.classList.toggle("show");
});

// Pet Details Modal Dismiss & Close Cross Button
document.addEventListener("click", e => {
  if (e.target.closest("#petModalCloseBtn") || e.target.closest("[data-bs-dismiss='modal']")) {
    closePetModal();
  }
  const modalEl = document.getElementById("petModal");
  if (modalEl && modalEl.classList.contains("show") && e.target === modalEl) {
    closePetModal();
  }
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") {
    closePetModal();
  }
});

// Pet form submission
$("#petForm")?.addEventListener("submit", e => {
  e.preventDefault();
  state.pet = {
    name: $("#petName")?.value?.trim() || "Bella",
    species: $("#petSpecies")?.value || "Dog",
    breed: $("#petBreed")?.value?.trim() || "Golden Retriever",
    age: $("#petAge")?.value || "2",
    gender: $("#petGender")?.value || "Female",
    vaccines: $("#petVaccines")?.value?.trim() || "DHPP and rabies vaccines updated.",
    image: pendingPetPhoto || (state.pet && state.pet.image) || null
  };
  saveUserToStorage();
  renderDashboard();
  renderPetProfile();
  updateFeedbackPersonalization();
  showView("petProfile");
  showToast("Pet information saved successfully on this device.");
});

// Pet Photo upload handler
$("#petPhotoInput")?.addEventListener("change", e => {
  const file = e.target.files && e.target.files[0];
  const errEl = $("#petPhotoError");
  const preview = $("#petPhotoPreview");
  if (errEl) errEl.textContent = "";
  if (!file) return;

  const validTypes = ["image/png", "image/jpeg", "image/webp"];
  if (!validTypes.includes(file.type)) {
    if (errEl) errEl.textContent = "Please choose a JPG, PNG or WebP image.";
    e.target.value = "";
    return;
  }
  if (file.size > 2 * 1024 * 1024) {
    if (errEl) errEl.textContent = "Please choose an image under 2MB.";
    e.target.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    pendingPetPhoto = reader.result;
    if (preview) preview.innerHTML = `<img src="${reader.result}" alt="Pet photo preview">`;
  };
  reader.onerror = () => {
    if (errEl) errEl.textContent = "That image could not be read. Please try another file.";
  };
  reader.readAsDataURL(file);
});

// Veterinarian form submission
$("#vetForm")?.addEventListener("submit", e => {
  e.preventDefault();
  state.vet = {
    name: $("#vetName")?.value?.trim() || (state.name ? (state.name.startsWith("Dr.") ? state.name : "Dr. " + state.name) : "Dr. Ayesha Khan"),
    specialization: $("#vetSpecialization")?.value?.trim() || "Small Animal Medicine & Surgery",
    contact: $("#vetContact")?.value?.trim() || (state.email || "+92 300 1234567"),
    image: $("#vetImage")?.value?.trim() || "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80"
  };
  saveUserToStorage();
  renderDashboard();
  renderVet();
  showView("vetProfile");
  showToast("Veterinarian profile saved on this device.");
});

// ==========================================
// FEEDBACK FORMS & STAR RATINGS (Portal & Home)
// ==========================================
setupStarRating("homeStarRatingGroup", "homeFeedbackRating", "homeRatingScoreLabel");
setupStarRating("portalStarRatingGroup", "feedbackRating", "portalRatingScoreLabel");

function handleFeedbackSubmission(formId, nameId, emailId, roleId, petNameId, ratingId, categoryId, messageId, recommendName, isPortal = false) {
  const form = $(formId);
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    const nameInput = $(nameId);
    const emailInput = $(emailId);
    const messageInput = $(messageId);
    const roleSelect = $(roleId);
    const petNameInput = $(petNameId);
    const ratingInput = $(ratingId);
    const categorySelect = $(categoryId);
    const recommendInput = $(`input[name="${recommendName}"]:checked`);

    const name = nameInput?.value?.trim();
    const email = emailInput?.value?.trim();
    const message = messageInput?.value?.trim();
    const role = roleSelect?.value || "Pet Parent";
    const petName = petNameInput?.value?.trim() || (state.pet ? state.pet.name : "");
    const rating = parseInt(ratingInput?.value || "5", 10);
    const category = categorySelect?.value || "General Pet Care";
    const recommend = recommendInput?.value || "Definitely!";

    const nameErr = $(`${nameId}Error`);
    const emailErr = $(`${emailId}Error`);
    const messageErr = $(`${messageId}Error`);

    if (nameErr) nameErr.textContent = "";
    if (emailErr) emailErr.textContent = "";
    if (messageErr) messageErr.textContent = "";
    nameInput?.classList.remove("is-invalid");
    emailInput?.classList.remove("is-invalid");
    messageInput?.classList.remove("is-invalid");

    let ok = true;
    if (!name) {
      if (nameErr) nameErr.textContent = "Please enter your name.";
      nameInput?.classList.add("is-invalid");
      ok = false;
    }
    if (!email) {
      if (emailErr) emailErr.textContent = "Please enter your email address.";
      emailInput?.classList.add("is-invalid");
      ok = false;
    } else if (!isValidEmail(email)) {
      if (emailErr) emailErr.textContent = "Please enter a valid email address.";
      emailInput?.classList.add("is-invalid");
      ok = false;
    }
    if (!message) {
      if (messageErr) messageErr.textContent = "Please provide your feedback / suggestion.";
      messageInput?.classList.add("is-invalid");
      ok = false;
    }

    if (!ok) return;

    const newFeedback = {
      id: `fb-${Date.now()}`,
      name,
      email,
      role,
      petName,
      rating,
      category,
      message,
      recommend,
      date: "Just now",
      avatarIcon: "bi-person-heart",
      isNew: true
    };

    state.feedback.unshift(newFeedback);
    saveFeedbackToStorage();
    renderFeedback();

    form.reset();
    if (isPortal) resetPortalStarRating();
    else resetHomeStarRating();

    showToast(`Thank you, ${name}! Your pet feedback has been published.`);
  });
}

handleFeedbackSubmission("#feedbackForm", "#feedbackName", "#feedbackEmail", "#feedbackRoleType", "#feedbackPetName", "#feedbackRating", "#feedbackCategory", "#feedbackMessage", "portalRecommend", true);
handleFeedbackSubmission("#homeFeedbackForm", "#homeFeedbackName", "#homeFeedbackEmail", "#homeFeedbackRole", "#homeFeedbackPetName", "#homeFeedbackRating", "#homeFeedbackCategory", "#homeFeedbackMessage", "homeRecommend", false);

// Product Filters & Search
["homeProductSearch", "homeProductCategory", "homeProductSort"].forEach(id => {
  $("#" + id)?.addEventListener(id.includes("Search") ? "input" : "change", renderHomeProducts);
});
["productSearch", "productCategory", "productSort"].forEach(id => {
  $("#" + id)?.addEventListener(id.includes("Search") ? "input" : "change", renderPortalProducts);
});

// Location Filters & Search
["homeLocationSearch", "homeLocationCategory"].forEach(id => {
  $("#" + id)?.addEventListener(id.includes("Search") ? "input" : "change", renderHomeLocations);
});
["locationSearch", "locationCategory"].forEach(id => {
  $("#" + id)?.addEventListener(id.includes("Search") ? "input" : "change", renderPortalLocations);
});

// Video Filters & Search
["homeVideoSearch", "homeVideoCategory"].forEach(id => {
  $("#" + id)?.addEventListener(id.includes("Search") ? "input" : "change", renderHomeVideos);
});
["videoSearch", "videoCategory"].forEach(id => {
  $("#" + id)?.addEventListener(id.includes("Search") ? "input" : "change", renderPortalVideos);
});

$("#medicalSearch")?.addEventListener("input", renderMedical);
$("#doctorSelect")?.addEventListener("change", updateSlots);
$("#homeDoctorSelect")?.addEventListener("change", updateHomeSlots);

// Appointment Booking form (Portal & Home)
function handleBookingSubmission(formId, selectId, dateId, slotId, confirmId) {
  const form = $(formId);
  form?.addEventListener("submit", e => {
    e.preventDefault();
    const docs = state.doctors && state.doctors.length ? state.doctors : DEFAULT_DOCTORS;
    const doctor = docs.find(d => d.id === $(selectId)?.value) || docs[0];
    const date = $(dateId)?.value;
    const slot = $(slotId)?.value;

    if (!doctor || !date || !slot) {
      showToast("Please complete all appointment fields.");
      return;
    }

    const booking = {
      doctor: doctor.name,
      clinic: doctor.clinic,
      date,
      slot,
      ownerName: state.name || "Pet Parent",
      petName: state.pet ? state.pet.name : "Pet",
      createdAt: new Date().toISOString()
    };

    try {
      const saved = JSON.parse(localStorage.getItem(APPOINTMENTS_STORAGE_KEY) || "[]");
      saved.push(booking);
      localStorage.setItem(APPOINTMENTS_STORAGE_KEY, JSON.stringify(saved));
    } catch (err) {
      console.warn("Could not save appointment", err);
    }

    const confirmEl = $(confirmId);
    if (confirmEl) {
      confirmEl.classList.remove("d-none");
      confirmEl.innerHTML = `<i class="bi bi-check-circle-fill text-success me-1"></i> Appointment confirmed with ${escapeHTML(doctor.name)} on ${new Date(date + "T12:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })} at ${escapeHTML(slot)}.`;
    }

    renderAppointments();
    showToast(`Consultation booked with ${doctor.name}!`);
  });
}

handleBookingSubmission("#appointmentForm", "#doctorSelect", "#appointmentDate", "#slotSelect", "#bookingConfirmation");
handleBookingSubmission("#homeAppointmentForm", "#homeDoctorSelect", "#homeAppointmentDate", "#homeSlotSelect", "#homeBookingConfirmation");

// Set min dates for appointment forms
["#appointmentDate", "#homeAppointmentDate"].forEach(id => {
  const el = $(id);
  if (el) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    el.setAttribute("min", tomorrow.toISOString().split("T")[0]);
    el.value = tomorrow.toISOString().split("T")[0];
  }
});

// Pet Adoption Filter Pills (Portal)
$("#petFilters")?.addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  $$("#petFilters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentFilterSpecies = btn.dataset.filter || "All";
  renderPortalAdoption();
});
$("#petStatusFilter")?.addEventListener("change", renderPortalAdoption);

// Pet Adoption Filter Pills (Home)
$("#homePetFilters")?.addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  $$("#homePetFilters button").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  currentHomeFilterSpecies = btn.dataset.filter || "All";
  renderHomeAdoption();
});
$("#homePetStatusFilter")?.addEventListener("change", renderHomeAdoption);

// Live Clock
setInterval(() => {
  const clockEl = $("#clock");
  if (clockEl) clockEl.textContent = new Date().toLocaleTimeString();
}, 1000);
const clockInit = $("#clock");
if (clockInit) clockInit.textContent = new Date().toLocaleTimeString();

// Geolocation Detection
function initGeo() {
  const locEl = $("#locationText");
  if (!locEl) return;
  locEl.textContent = "Karachi, Pakistan";
  if (navigator.geolocation && window.location.protocol.startsWith("http")) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        locEl.innerHTML = `<i class="bi bi-geo-alt-fill text-primary"></i> Karachi (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`;
      },
      () => {
        locEl.textContent = "Karachi, Pakistan";
      },
      { timeout: 4000, maximumAge: 60000 }
    );
  }
}
initGeo();

// Visitor count animation
setInterval(() => {
  const countEl = $("#visitorCount");
  if (countEl) {
    let n = 12487 + Math.floor(Math.random() * 50);
    countEl.textContent = n.toLocaleString();
  }
}, 5000);

// Ticker text animation
setInterval(() => {
  const messages = [
    "Welcome to FurEver Care — unconditional love and trusted pet care guidance.",
    "Explore 24+ pet products, feeding guides, and grooming resources.",
    "Discover cozy beds, healthy food, and grooming tools loaded live from JSON.",
    "Book top-rated veterinary doctors and view patient medical histories.",
    "Every rescued pet deserves a loving forever home."
  ];
  const tickerEl = $("#tickerText");
  if (tickerEl) tickerEl.innerHTML = `<i class="bi bi-stars text-primary me-2"></i>${messages[Math.floor(Math.random() * messages.length)]}`;
}, 6000);

// Start data loading and initial render
loadData();

// Restore saved session from LocalStorage
(function restoreSession() {
  try {
    const saved = loadUserFromStorage();
    if (saved && saved.name) {
      state.name = saved.name;
      state.email = saved.email || "";
      state.role = saved.role || "owner";
      state.pet = saved.pet || null;
      state.vet = saved.vet || null;
      state.cartCount = saved.cartCount || 0;
      updateUserDisplay();
    }
  } catch (e) {}
})();

// ==========================================
// 5. HERO CHARACTER ANIMATION & PARALLAX
// (PRESERVED 100% AS REQUIRED)
// ==========================================
(function heroInteractions() {
  const stage = $("#heroStage"), wrap = $("#heroCharacterWrap"), hero = $("#heroSection");
  if (!stage || !wrap || !hero) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (isFinePointer) {
    stage.addEventListener("mousemove", e => {
      const r = stage.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width) - 0.5;
      const ny = ((e.clientY - r.top) / r.height) - 0.5;
      wrap.style.setProperty("--px", `${nx * 18}px`);
      wrap.style.setProperty("--py", `${ny * 14}px`);
      wrap.style.setProperty("--pr", `${nx * -4}deg`);
    });
    stage.addEventListener("mouseleave", () => {
      wrap.style.setProperty("--px", "0px");
      wrap.style.setProperty("--py", "0px");
      wrap.style.setProperty("--pr", "0deg");
    });
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) {
        const progress = Math.min(Math.max((0 - r.top) / Math.max(r.height, 1), 0), 1);
        stage.style.transform = `translateY(${progress * 24}px)`;
      }
      ticking = false;
    });
  }, { passive: true });
})();

})();
