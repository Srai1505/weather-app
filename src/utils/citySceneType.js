

const DESERT_CITIES = [
  "jaisalmer", "bikaner", "jodhpur", "barmer", "jaipur", "ajmer", "pali",
  "nagaur", "churu", "sikar", "phalodi", "kishangarh", "sirohi",
  "dubai", "abu dhabi", "sharjah", "doha", "riyadh", "cairo", "phoenix", "las vegas", "albuquerque", "el paso", "tucson", "fresno", "bakersfield", "sacramento", "los angeles", "san diego", "las cruces", "mesa", "chandler", "gilbert", "scottsdale", "tempe", "glendale", "surprise", "yuma", "carlsbad", "indio", "palm springs",
];

const COASTAL_CITIES = [
  "mumbai", "goa", "panaji", "margao", "vasco da gama", "mangalore",
  "mangaluru", "udupi", "kochi", "cochin", "kozhikode", "calicut",
  "thiruvananthapuram", "trivandrum", "kollam", "alappuzha", "kannur",
  "kasaragod", "chennai", "puducherry", "pondicherry", "cuddalore",
  "nagapattinam", "visakhapatnam", "vizag", "kakinada", "nellore",
  "machilipatnam", "bhimavaram", "puri", "diu", "daman", "veraval",
  "porbandar", "dwarka", "somnath", "surat", "navsari", "valsad",
  "ratnagiri", "alibaug", "karwar", "gokarna", "udupi", "kanyakumari",
  "rameswaram", "tuticorin", "thoothukudi", "port blair", "kavaratti",
  "digha", "haldia", "paradip",
  "honolulu", "miami", "sydney", "barcelona",
];

const FOREST_CITIES = [
  "manali", "shimla", "dharamshala", "mcleodganj", "dalhousie", "kasauli",
  "kufri", "chamba", "mussoorie", "nainital", "almora", "ranikhet",
  "kausani", "auli", "rishikesh", "haridwar", "dehradun", "pithoragarh",
  "gangtok", "darjeeling", "kalimpong", "pelling", "ooty",
  "udhagamandalam", "kodaikanal", "munnar", "coorg", "madikeri",
  "wayanad", "coonoor", "yercaud", "kotagiri", "chikmagalur", "sakleshpur",
  "mahabaleshwar", "matheran", "lonavala", "khandala", "panchgani",
  "shillong", "cherrapunji", "tawang", "itanagar", "kohima", "aizawl",
  "imphal", "agartala", "ranchi", "netarhat", "hazaribagh", "jamshedpur",
  "pachmarhi", "kanha", "bandhavgarh",
  "portland", "vancouver",
];

const SKYLINE_CITIES = [
  "delhi", "new delhi", "bengaluru", "bangalore", "hyderabad", "kolkata",
  "pune", "ahmedabad", "gurugram", "gurgaon", "noida", "faridabad",
  "chandigarh", "indore", "nagpur", "lucknow", "bhopal", "vadodara",
  "coimbatore", "thane", "navi mumbai", "ghaziabad",
  "new york", "tokyo", "shanghai", "singapore", "hong kong", "chicago",
  "london", "toronto",
];

const PLAINS_HINT_CITIES = [
  
];

export function getCityScene(cityName) {
  const key = (cityName || "").toLowerCase().trim();

  if (DESERT_CITIES.includes(key)) return "desert";
  if (COASTAL_CITIES.includes(key)) return "coastal";
  if (FOREST_CITIES.includes(key)) return "forest";
  if (SKYLINE_CITIES.includes(key)) return "skyline";


  return "plains";
}
