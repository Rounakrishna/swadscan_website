export const RESTAURANT_PROFILE = {
  name: "The Ember & Olive Bistro",
  tagline: "Modern Woodfired Kitchen & Craft Bar",
  slug: "ember-olive",
  table: "Table #04",
  rating: 4.9,
  reviews: 1420,
  location: "Indiranagar 100ft Rd, Bengaluru",
  currency: "₹",
  coverImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
  logo: "🔥",
  phone: "+91 87574 01890",
  wifiPassword: "emberguestwifi",
};

export const MENU_CATEGORIES = [
  { id: "all", name: "All Dishes", icon: "✨" },
  { id: "starters", name: "Starters & Tapas", icon: "🥟" },
  { id: "burgers", name: "Artisanal Burgers", icon: "🍔" },
  { id: "pizzas", name: "Woodfired Pizzas", icon: "🍕" },
  { id: "mains", name: "Bowls & Biryani", icon: "🥘" },
  { id: "drinks", name: "Cold Brews & Shakes", icon: "🍹" },
  { id: "desserts", name: "Craft Desserts", icon: "🍰" },
];

export const DISHES = [
  {
    id: "dish-1",
    name: "Smoked Truffle Brie Burger",
    category: "burgers",
    price: 389,
    originalPrice: 449,
    isVeg: false,
    isBestseller: true,
    isSpicy: false,
    calories: "580 kcal",
    prepTime: "12 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    description: "Charcoal brioche bun, double smashed tender patty, molten French brie cheese, caramelized balsamic onions, and shaved black winter truffle aioli.",
    has3D: true,
    modelType: "burger",
    ingredients: ["Charcoal Brioche", "Smoked Patty", "Molten Brie", "Black Truffle Aioli", "Arugula"],
    allergens: ["Gluten", "Dairy"],
    translations: {
      en: {
        name: "Smoked Truffle Brie Burger",
        description: "Charcoal brioche bun, double smashed tender patty, molten French brie, caramelized onions and black truffle aioli.",
      },
      hi: {
        name: "स्मोक्ड ट्रफल ब्री बर्गर",
        description: "चारकोल ब्रियोश बन, डबल स्मैश्ड पैटी, फ्रेंच ब्री चीज़, कैरामेलाइज़्ड प्याज़ और ब्लैक ट्रफल सॉस।",
      },
      gu: {
        name: "સ્મોક્ડ ટ્રફલ બ્રી બર્ગર",
        description: "ચારકોલ બ્રિઓશ બન, રસદાર ડબલ પૅટી, ઓગળેલું બ્રી ચીઝ અને વિન્ટર ટ્રફલ સૉસ.",
      },
      mr: {
        name: "स्मोक्ड ट्रफल ब्री बर्गर",
        description: "चारकोल ब्रिओश बन, डबल पॅटी, वितळलेले फ्रेंच ब्री चीज आणि स्वादिष्ट ब्लॅक ट्रफल सॉस.",
      },
      ta: {
        name: "ஸ்மோக்ட் ட்ரஃபிள் ப்ரீ பர்கர்",
        description: "சார்க்கோல் பிரியோஷ் பன், இரட்டை பாட்டி, உருகிய சீஸ் மற்றும் கருப்பு ட்ரஃபிள் சாஸ்.",
      },
      bn: {
        name: "স্মোকড ট্রাফেল ব্রি বার্গার",
        description: "চারকোল ব্রাইওশ বান, ডবল স্ম্যাশড প্যাটি, গলিত ফরাসি চিজ এবং কালো ট্রাফেল আইওলি।",
      }
    }
  },
  {
    id: "dish-2",
    name: "Burrata & San Marzano Pizza",
    category: "pizzas",
    price: 549,
    originalPrice: 599,
    isVeg: true,
    isBestseller: true,
    isSpicy: false,
    calories: "720 kcal",
    prepTime: "15 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    description: "48-hour fermented sourdough crust, sweet Italian San Marzano tomatoes, whole fresh pugliese burrata, Genovese basil, and EVOO drizzle.",
    has3D: true,
    modelType: "pizza",
    ingredients: ["Sourdough Crust", "San Marzano D.O.P.", "Fresh Burrata", "Sweet Basil", "Cold Pressed EVOO"],
    allergens: ["Gluten", "Dairy"],
    translations: {
      en: {
        name: "Burrata & San Marzano Pizza",
        description: "48-hour fermented sourdough crust, San Marzano tomatoes, whole fresh burrata, and Genovese basil.",
      },
      hi: {
        name: "बुर्राटा सैन मारज़ानो पिज़्ज़ा",
        description: "48 घंटे फर्मेंटेड खट्टा क्रस्ट, सैन मारज़ानो टमाटर, ताज़ा बुर्राटा चीज़ और तुलसी के पत्ते।",
      },
      gu: {
        name: "બુરાટા સેન માર્ઝાનો પિઝા",
        description: "૪૮ કલાક આથો આપેલું ક્રસ્ટ, તાજાં ટામેટાં, મોટો બુરાટા ચીઝ બોલ અને લીલો તુલસી.",
      },
      mr: {
        name: "बुर्राटा सॅन मारझानो पिझ्झा",
        description: "४८ तास आंबवलेला क्रस्ट, अस्सल इटालियन टोमॅटो आणि ताजे बुर्राटा चीज.",
      },
      ta: {
        name: "புர்ராட்டா சான் மர்சானோ பீட்சா",
        description: "48 மணிநேர புளித்த மாவு கிரஸ்ட், சான் மர்சானோ தக்காளி மற்றும் புதிய சீஸ்.",
      },
      bn: {
        name: "বুরাটা সান মারজানো পিজ্জা",
        description: "৪৮ ঘন্টা গাঁজানো সাওয়ারডো ক্রাস্ট, মিষ্টি টমেটো এবং তাজা নরম বুরাটা চিজ।",
      }
    }
  },
  {
    id: "dish-3",
    name: "Old Delhi Butter Chicken Croquettes",
    category: "starters",
    price: 329,
    originalPrice: 380,
    isVeg: false,
    isBestseller: true,
    isSpicy: true,
    calories: "420 kcal",
    prepTime: "10 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80",
    description: "Crispy golden panko-crusted morsels bursting with shredded 24-hr slow cooked tandoori chicken in rich velvet makhani glaze.",
    has3D: false,
    modelType: "starter",
    ingredients: ["Pulled Tandoori Chicken", "Makhani Reduction", "Panko Crust", "Mint Caviar"],
    allergens: ["Dairy", "Gluten"],
    translations: {
      en: {
        name: "Old Delhi Butter Chicken Croquettes",
        description: "Crispy panko croquettes stuffed with pulled slow-cooked tandoori chicken in rich makhani sauce.",
      },
      hi: {
        name: "पुरानी दिल्ली बटर चिकन क्रोकेट्स",
        description: "क्रिस्पी सुनहरी बाइट्स जिसमें भरा है 24 घंटे धीमी आंच पर पका मखमली बटर चिकन।",
      },
      gu: {
        name: "ઓલ્ડ દિલ્હી બટર ચિકન ક્રોકેટ્સ",
        description: "ક્રિસ્પી ગોલ્ડન ક્રોકેટ્સ જેમાં મખમલી બટર ચિકનની સ્વાદિષ્ટ ભરેલી છે.",
      },
      mr: {
        name: "ओल्ड दिल्ली बटर चिकन क्रोकेट्स",
        description: "कुरकुरीत गोल्डेन क्रॉकेट्स ज्यामध्ये मखमली तंदूरी बटर चिकन भरलेले आहे.",
      },
      ta: {
        name: "பட்டர் சிக்கன் க்ரோக்கெட்ஸ்",
        description: "மொறுமொறுப்பான மேல்புறமும் சுவையான பட்டர் சிக்கன் உள்ளடக்கமும் கொண்டது.",
      },
      bn: {
        name: "ওল্ড দিল্লি বাটার চিকেন ক্রোকেটস",
        description: "মুচমুচে সোনালি ক্রোকেট যাতে ভরা রয়েছে ধীর আঁচে রান্না করা মাখানি বাটার চিকেন।",
      }
    }
  },
  {
    id: "dish-4",
    name: "Crispy Truffle Parmesan Fries",
    category: "starters",
    price: 249,
    originalPrice: 289,
    isVeg: true,
    isBestseller: false,
    isSpicy: false,
    calories: "380 kcal",
    prepTime: "8 mins",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80",
    description: "Double fried Russet potatoes tossed in aromatic white truffle oil, grated 24-month aged Reggiano parmesan, and cracked peppercorn.",
    has3D: false,
    ingredients: ["Russet Potato", "White Truffle Oil", "Aged Parmigiano", "Rosemary Dust"],
    allergens: ["Dairy"],
    translations: {
      en: {
        name: "Crispy Truffle Parmesan Fries",
        description: "Double fried potatoes tossed with white truffle oil, grated Reggiano parmesan, and cracked pepper.",
      },
      hi: {
        name: "क्रिस्पी ट्रफल परमेज़ान फ्राइज़",
        description: "व्हाइट ट्रफल ऑयल और 24 महीने पुराने परमेज़ान चीज़ में टॉस किए गए कुरकुरे फ्राइज़।",
      },
      gu: {
        name: "ક્રિસ્પી ટ્રફલ પર્મેસન ફ્રાઈઝ",
        description: "ટ્રફલ તેલ અને ચીઝમાં શેકેલી કરકરી ફ્રેંચ ફ્રાઈઝ.",
      },
      mr: {
        name: "क्रिस्पी ट्रफल पारमेझान फ्राईज",
        description: "कुरकुरीत फ्राईज ट्रफल तेल आणि ताज्या चीजमध्ये टॉस केलेले.",
      },
      ta: {
        name: "மொறுமொறு ட்ரஃபிள் பிரைஸ்",
        description: "சீஸ் மற்றும் ட்ரஃபிள் சுவையூட்டப்பட்ட சுவையான பிரெஞ்சு பிரைஸ்.",
      },
      bn: {
        name: "ক্রিস্পি ট্রাফেল পারমেসান ফ্রাইস",
        description: "ট্রাফেল অয়েল এবং পারমেসান চিজে মাখানো মচমচে আলু ভাজা।",
      }
    }
  },
  {
    id: "dish-5",
    name: "Nawabi Dum Gosht Biryani",
    category: "mains",
    price: 499,
    originalPrice: 550,
    isVeg: false,
    isBestseller: true,
    isSpicy: true,
    calories: "690 kcal",
    prepTime: "20 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80",
    description: "Slow sealed brass degchi dum cooked aged Daawat basmati, tender fall-off-the-bone prime mutton, saffron infusion, and burani garlic raita.",
    has3D: false,
    ingredients: ["Aged Basmati", "Prime Mutton", "Kashmiri Saffron", "Brown Onions", "Clarified Desi Ghee"],
    allergens: ["Dairy"],
    translations: {
      en: {
        name: "Nawabi Dum Gosht Biryani",
        description: "Slow dum-cooked basmati rice with tender prime mutton, saffron strands, and garlic burani raita.",
      },
      hi: {
        name: "नवाबी दम गोश्त बिरयानी",
        description: "पीतल की देगची में धीमी आंच पर दम लगी खुशबूदार बासमती चावल और लज़ीज़ मटन बिरयानी।",
      },
      gu: {
        name: "નવાબી દમ ગોષ્ટ બિરયાની",
        description: "ધીમી આંચે બનેલી કેસરી સુગંધિત બાસમતી ચોખા અને મટન બિરયાની.",
      },
      mr: {
        name: "नवाबी दम गोश्त बिर्याणी",
        description: "हवाबंद भांड्यात मंद आचेवर शिजवलेली केशरयुक्त मटण बिर्याणी.",
      },
      ta: {
        name: "நவாபி தம் மட்டன் பிரியாணி",
        description: "பாரம்பரிய முறையில் சமைக்கப்பட்ட மென்மையான மட்டன் பிரியாணி.",
      },
      bn: {
        name: "নওয়াবি দম গোশত বিরিয়ানি",
        description: "ধীর আঁচে মাটির হাঁড়িতে তৈরি সুগন্ধি বাসমতী চাল ও নরম খাসির মাংসের বিরিয়ানি।",
      }
    }
  },
  {
    id: "dish-6",
    name: "Spanish Saffron & Wild Berry Cold Brew",
    category: "drinks",
    price: 220,
    originalPrice: 260,
    isVeg: true,
    isBestseller: false,
    isSpicy: false,
    calories: "110 kcal",
    prepTime: "4 mins",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=800&q=80",
    description: "20-hour steeped Chikmagalur Arabica cold brew infused with Spanish saffron syrup, crushed mountain blackberries, and sparkling citrus tonic.",
    has3D: false,
    ingredients: ["Arabica Cold Brew", "Saffron Elixir", "Wild Blackberry Purée", "Tonic Water"],
    allergens: [],
    translations: {
      en: {
        name: "Spanish Saffron Cold Brew",
        description: "20-hour steeped Arabica cold brew with saffron infusion and mountain blackberries.",
      },
      hi: {
        name: "स्पैनिश केसर कोल्ड ब्रू",
        description: "20 घंटे ठंडे पानी में निकली चिकमगलूर कॉफी, असली केसर और जंगली बेरी के साथ।",
      },
      gu: {
        name: "સ્પેનિશ કેસર કોલ્ડ બ્રૂ",
        description: "૨૦ કલાક પલાળેલી સ્પેશિયલ કોલ્ડ કોફી કેસર અને બ્લેકબેરી સ્વાદ સાથે.",
      },
      mr: {
        name: "स्पॅनिश केशर कोल्ड ब्रू",
        description: "२० तास मुरलेली स्पेशल कोल्ड कॉफी, केशर आणि रानटी बेरींचा अनोखा संगम.",
      },
      ta: {
        name: "ஸ்பானிஷ் சாஃப்ரான் கோல்ட் ப்ரூ",
        description: "குளிர்ந்த முறையில் வடிகட்டப்பட்ட காபி மற்றும் குங்குமப்பூ சுவை கலவை.",
      },
      bn: {
        name: "স্প্যানিশ জাফরান কোল্ড ব্রিউ",
        description: "২০ ঘণ্টা ধরে ঠান্ডা জলে তৈরি অ্যারাবিকা কফি, খাঁটি জাফরান ও বুনো বেরির নির্যাস।",
      }
    }
  },
  {
    id: "dish-7",
    name: "Basque Burnt Salted Caramel Cheesecake",
    category: "desserts",
    price: 290,
    originalPrice: 340,
    isVeg: true,
    isBestseller: true,
    isSpicy: false,
    calories: "460 kcal",
    prepTime: "5 mins",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80",
    description: "Caramelized charred exterior with an impossibly creamy molten Philadelphia cream cheese center, drizzled with sea salt vanilla bean toffee sauce.",
    has3D: true,
    modelType: "dessert",
    ingredients: ["Philadelphia Cream Cheese", "Madagascan Vanilla", "Dark Burnt Caramel", "Flaky Maldon Salt"],
    allergens: ["Dairy", "Eggs"],
    translations: {
      en: {
        name: "Basque Burnt Caramel Cheesecake",
        description: "Caramelized charred top, creamy molten cheese center, and sea salt vanilla bean caramel.",
      },
      hi: {
        name: "बास्क बर्न कैरेमल चीज़केक",
        description: "ऊपर से भुना हुआ कैरेमल क्रस्ट और अंदर से सुपर क्रीमी चीज़केक, समुद्री नमक के साथ।",
      },
      gu: {
        name: "બાસ્ક બર્ન્ટ કેરામેલ ચીઝકેક",
        description: "ઉપરથી ક્રિસ્પી કારામેલાઇઝ્ડ અને અંદરથી પીગળતું સુપર ક્રીમી ચીઝકેક.",
      },
      mr: {
        name: "बास्क बर्न कॅरॅमल चीजकेक",
        description: "वरच्या बाजूला भाजलेले कॅरॅमल आणि आत मऊसूत वितळणारे चीज.",
      },
      ta: {
        name: "பாஸ்க் சீஸ்கேக்",
        description: "மேல்புறம் காரமல் செய்யப்பட்ட மற்றும் உள்ளே மென்மையான க்ரீம் சீஸ்.",
      },
      bn: {
        name: "বাস্ক বার্নট ক্যারামেল চিজকেক",
        description: "পোড়ানো ক্যারামেলের শীর্ষ আবরণ এবং ভেতরে অসম্ভব নমনীয় গলিত চিজের ভরপুর স্বাদ।",
      }
    }
  }
];

export const LANGUAGES = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "gu", label: "ગુજરાતી", flag: "🇮🇳" },
  { code: "mr", label: "मराठी", flag: "🇮🇳" },
  { code: "ta", label: "தமிழ்", flag: "🇮🇳" },
  { code: "bn", label: "বাংলা", flag: "🇮🇳" },
];

export const PRICING_PLANS = [
  {
    id: "starter",
    name: "Starter",
    badge: "Food Trucks & Cafes",
    monthlyPrice: 299,
    yearlyPrice: 239,
    description: "Everything a small cafe or food stall needs to say goodbye to paper forever.",
    features: [
      "1 Dynamic QR Code Menu",
      "Unlimited Scans & Guests",
      "Instant Phone Price Updates",
      "Veg / Non-Veg / Allergen tags",
      "Standard PDF & QR Standee design",
      "Email & WhatsApp Support",
    ],
    popular: false,
    cta: "Start 14-Day Free Trial",
  },
  {
    id: "pro",
    name: "Pro",
    badge: "Most Popular in India",
    monthlyPrice: 599,
    yearlyPrice: 479,
    description: "Designed for busy restaurants, casual dining & lounges wanting high table turnover.",
    features: [
      "Up to 5 Outlets / Menu Profiles",
      "3D Dish Visualizer Showcase",
      "Direct WhatsApp Table Ordering",
      "Multilingual Instant Translation (6 Languages)",
      "Custom Brand Theme & Custom Logo QR",
      "Real-time Sold Out (86) Live Toggle",
      "Analytics Dashboard (Popular items, views)",
      "Priority 24/7 WhatsApp VIP Support",
    ],
    popular: true,
    cta: "Claim Pro Free Trial",
  },
  {
    id: "ultra",
    name: "Enterprise",
    badge: "Chains & Fine Dining",
    monthlyPrice: 999,
    yearlyPrice: 799,
    description: "Full suite for multi-location restaurant chains, rooftop bars & luxury hospitality.",
    features: [
      "Unlimited Outlets & Tables",
      "Custom Domain (e.g. menu.yourbrand.com)",
      "POS & Kitchen Display (KDS) Webhook API",
      "AI Dish Descriptions & Calorie Estimator",
      "Custom Acrylic Standees Delivered to Door",
      "Dedicated Account Manager",
      "Staff Training & Fast Onboarding",
    ],
    popular: false,
    cta: "Talk to Founders",
  }
];

export const FAQS = [
  {
    question: "Do guests need to download an app to view the menu?",
    answer: "Zero app downloads! Guests simply point their iPhone or Android camera at the QR code on the table, and the digital menu opens in under 0.8 seconds in Safari or Chrome.",
  },
  {
    question: "How fast does a price change take to show up?",
    answer: "Literally 1 second. Open your Swadscan phone dashboard, tap on the dish, update ₹380 to ₹420 or flip the toggle to 'Sold Out', hit Save — and every phone in your dining room sees the update instantly.",
  },
  {
    question: "Can customers place direct orders via WhatsApp?",
    answer: "Yes! Swadscan features MenuDekho's seamless WhatsApp integration. Customers add items to their digital tray, tap 'Send to WhatsApp', and your kitchen or captain receives a neatly formatted order with table number and special instructions.",
  },
  {
    question: "How does the 'See a dish in 3D' feature work?",
    answer: "Using our cutting-edge WebGL & 3D engine, your signature dishes can be viewed from 360 degrees on the guest's phone! Diners can rotate, zoom, and inspect layers, which increases high-ticket dessert and chef special orders by up to 28%.",
  },
  {
    question: "Can we support guests who prefer regional Indian languages?",
    answer: "Yes! Swadscan includes one-tap multilingual switching across Hindi, Gujarati, Marathi, Tamil, Bengali, and English. No manual translation needed — our system auto-localizes dishes and notes.",
  },
  {
    question: "Do you ship physical QR standees and table stickers?",
    answer: "Yes! As soon as you sign up, you get instant print-ready high-resolution vector files for your local printer. Plus, Pro and Enterprise subscribers receive a starter pack of premium laser-engraved acrylic standees delivered anywhere in India.",
  },
  {
    question: "Is there any commission taken on my food sales?",
    answer: "0% commission, always. You pay only the small flat subscription fee. 100% of your customer bills and earnings belong entirely to you.",
  }
];
