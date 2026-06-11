import { CheatCode, Game, UpdateItem, FAQItem } from "./types";

export const INDIAN_BIKES_CHEATS: CheatCode[] = [
  { code: "3380", name: "Robot Ai", category: "NPC / AI" },
  { code: "12345", name: "Heicarrier", category: "Aircraft / Special" },
  { code: "8001", name: "Police Helicopter", category: "Aircraft" },
  { code: "1#", name: "Invisible Car", category: "Special / Cheat" },
  { code: "1391", name: "Mercedes AMG", category: "Super Cars" },
  { code: "3111", name: "Military Car", category: "Military / Utility" },
  { code: "8012", name: "Bugatti", category: "Super Cars" },
  { code: "8011", name: "Bull Kart", category: "Special / Utility" },
  { code: "1207", name: "Innova", category: "SUV / Cars" },
  { code: "3835", name: "Lam Urus", category: "Super Cars" },
  { code: "0701", name: "Dragon", category: "Animals / Dinosaurs" },
  { code: "0601", name: "Hot Air Balloon", category: "Aircraft" },
  { code: "0606", name: "UFO", category: "Aircraft" },
  { code: "1820", name: "Land Cruiser", category: "SUV / Cars" },
  { code: "0002", name: "Defender", category: "SUV / Cars" },
  { code: "6", name: "Buffalo", category: "Animals" },
  { code: "10", name: "Elephant", category: "Animals" },
  { code: "6666", name: "G-Wagon", category: "SUV / Cars" },
  { code: "5643", name: "Tractor", category: "Special / Utility" },
  { code: "8370", name: "Rickshaw", category: "SUV / Cars" },
  { code: "3005", name: "GTR", category: "Super Cars" },
  { code: "3001", name: "Boat", category: "Special / Utility" },
  { code: "9191", name: "Thar", category: "SUV / Cars" },
  { code: "50", name: "Velociraptor", category: "Animals / Dinosaurs" },
  { code: "51", name: "T-Rex", category: "Animals / Dinosaurs" },
  { code: "52", name: "Spino", category: "Animals / Dinosaurs" },
  { code: "53", name: "Brachiosaurus", category: "Animals / Dinosaurs" },
  { code: "6677", name: "JCB", category: "Special / Utility" },
  { code: "8880", name: "Hummer Car", category: "SUV / Cars" },
  { code: "3100", name: "Bolero", category: "SUV / Cars" },
  { code: "320", name: "Jet Pack", category: "Special / Utility" },
  { code: "330", name: "Jet Pack Mini", category: "Special / Utility" },
  { code: "2244", name: "Supra", category: "Super Cars" },
  { code: "8123", name: "Mustang", category: "Super Cars" },
  { code: "8811", name: "Ferrari", category: "Super Cars" },
  { code: "6021", name: "Super Splendor", category: "Bikes" },
  { code: "2030", name: "Zombie", category: "NPC / AI" },
  { code: "4040", name: "Tank", category: "Military / Utility" },
  { code: "5050", name: "Dino", category: "Animals / Dinosaurs" },
  { code: "9129", name: "Infinity Health", category: "Player Abilities" },
  { code: "2020", name: "Endeavour", category: "SUV / Cars" },
  { code: "9", name: "Night Mode", category: "Player Abilities" },
  { code: "1212", name: "Truck", category: "Special / Utility" },
  { code: "01212", name: "Truck with Trailer", category: "Special / Utility" },
  { code: "606", name: "Fire Truck", category: "Special / Utility" },
  { code: "1001", name: "Legendar", category: "SUV / Cars" },
  { code: "300", name: "Tarzen", category: "Special / Cheat" },
  { code: "200", name: "Horse", category: "Animals" },
  { code: "4050", name: "Apache", category: "Bikes" },
  { code: "0 + [Car Code]", name: "Monster Truck Version", category: "Special / Cheat" },
  { code: "4000", name: "Porsche", category: "Super Cars" },
  { code: "999", name: "Yamaha VMAX", category: "Bikes" },
  { code: "888", name: "Yamaha FZ10", category: "Bikes" },
  { code: "777", name: "Ducati Diavel", category: "Bikes" },
  { code: "666", name: "Benelli TNT", category: "Bikes" },
  { code: "333", name: "Scorpio Classic", category: "SUV / Cars" },
  { code: "444", name: "Scorpio S11", category: "SUV / Cars" },
  { code: "555", name: "Plane", category: "Aircraft" },
  { code: "1000", name: "Fortuner", category: "SUV / Cars" },
  { code: "2000", name: "Rolls Royce", category: "Super Cars" },
  { code: "6000", name: "Tron Bike", category: "Bikes" },
  { code: "400", name: "ZX10R Bike", category: "Bikes" },
  { code: "600", name: "Dog", category: "Animals" },
  { code: "1111", name: "Cycle", category: "Bikes" },
  { code: "8888", name: "Duke 1290", category: "Bikes" },
  { code: "7777", name: "Duke 200", category: "Bikes" },
  { code: "6666", name: "Range Rover", category: "SUV / Cars" },
  { code: "5555", name: "Ghost Raider Bike", category: "Bikes" },
  { code: "4444", name: "Bugatti Chiron", category: "Super Cars" },
  { code: "800", name: "Bugatti v2", category: "Super Cars" },
  { code: "900", name: "Koenigsegg", category: "Super Cars" },
  { code: "500", name: "Audi", category: "Super Cars" },
  { code: "12345", name: "More NPC", category: "NPC / AI" },
  { code: "54321", name: "More Traffic Cars", category: "NPC / AI" },
  { code: "3333", name: "Lamborghini", category: "Super Cars" },
  { code: "700", name: "Lamborghini v2", category: "Super Cars" },
  { code: "0015", name: "Yamaha R15", category: "Bikes" },
  { code: "00", name: "Fuel Tank", category: "Special / Utility" },
  { code: "0", name: "Gas Tank", category: "Special / Utility" },
  { code: "0000", name: "Hero Pleasure", category: "Bikes" },
  { code: "3000", name: "Kawasaki Ninja H2r", category: "Bikes" },
  { code: "5000", name: "Pulsar RS200", category: "Bikes" },
  { code: "7000", name: "Hayabusa", category: "Bikes" },
  { code: "8000", name: "Helicopter", category: "Aircraft" },
  { code: "9000", name: "Splendor", category: "Bikes" },
  { code: "9090", name: "Thar Modified", category: "SUV / Cars" },
  { code: "9999", name: "Royal Enfield Bullet", category: "Bikes" },
  { code: "2222", name: "ATV", category: "Bikes" },
  { code: "1190", name: "New KTM", category: "Bikes" },
  { code: "4215", name: "Duke (Alternative)", category: "Bikes" },
  { code: "1210", name: "KTM Standard", category: "Bikes" },
  { code: "1211", name: "Pulsar Standard", category: "Bikes" },
  { code: "1215", name: "Super Jump", category: "Player Abilities" },
  { code: "1216", name: "Ultra Super Jump", category: "Player Abilities" },
  { code: "1120", name: "Skyfall", category: "Player Abilities" },
  { code: "1112", name: "Slow Motion", category: "Player Abilities" },
  { code: "7112", name: "Moon Gravity", category: "Player Abilities" }
];

export const GAMES_LIST: Game[] = [
  {
    id: "real-cricket-20",
    name: "Real Cricket™ 20",
    presents: "Nautilus Mobiles",
    size: "650.0 MB",
    version: "6.0",
    android: "Android 7 and up",
    launched: "Apr 28, 2026",
    lastUpdated: "Apr 28, 2026",
    safe: true,
    category: "Sports",
    about: "Welcome to an authentic, complete and surreal Cricket experience - Real Cricket™ 20. We strive to provide a rich cricketing experience to the Cricket Lovers.",
    playstoreUrl: "https://play.google.com/store/apps/details?id=com.nautilus.RealCricket3D",
    downloadUrl: "https://d.apkpure.net/b/XAPK/com.nautilus.RealCricket3D?version=latest",
    features: [
      "SANJAY MANJREKAR COMMENTARY - English, Hindi and various other commentary packs.",
      "CHALLENGE MODE - Be a part of the Epic Battles from Cricket History and finish the chases... YOUR WAY.",
      "ROAD TO WORLD CUP & ROAD TO RCPL - Play all historic ODI World Cup & RCPL tournament editions.",
      "REAL-TIME MULTIPLAYER - 1P vs 1P multiplayer, 2P vs 2P team co-op, Spectate live games.",
      "ALL NEW PRO CAM - Play from the eyes of the batsman and feel the thrill of the ball at 90 MPH.",
      "PRO AUCTION MODE - Build your dream franchise squad in the only fully simulated Players Auction on mobile.",
      "ULTRAEDGE REVIEW - Review close decisions with Hotspot and Snicko-meter review analysis tools.",
      "AUTHENTIC STADIUMS - High fidelity, realistic cricket stadium models including Lord's, Melbourne, Mumbai, and Kolkata."
    ],
    hasSubpage: true
  },
  {
    id: "indian-bikes-driving-3d",
    name: "Indian Bikes Driving 3D",
    presents: "Rohit Gaming Studio",
    size: "170.0 MB",
    version: "81.0",
    android: "Android 6 and up",
    launched: "Dec 28, 2020",
    lastUpdated: "Nov 26, 2025",
    safe: true,
    category: "Simulation",
    about: "Drive the most famous Bikes and Cars of India through challenging open-world roads that will test all your skills as a master stunt driver. Unlock incredible hidden vehicles, aircraft, dinos, and superpowers using your in-game smartphone dialer!",
    playstoreUrl: "https://play.google.com/store/apps/details?id=com.Rohit.IndianBikes",
    downloadUrl: "https://d.apkpure.net/b/XAPK/com.Rohit.IndianBikes?version=latest",
    features: [
      "IMMERSIVE OPEN WORLD - Dynamic physics, vehicle destruction mechanics, and multiple stunt locations.",
      "INTERACTIVE CELLPHONE DIALER - Enter secret numbers as high-tech cheat codes to instantiate instant assets.",
      "MASSIVE ROSTER - Spawn Lamborghinis, Thar 4x4s, Helicopters, Velociraptors, and fire trucks instantly.",
      "CHEATS GRID ENHANCED - Jump like Hulk, trigger slow motion matrix, or activate low-gravity moon mode."
    ],
    cheatCodes: INDIAN_BIKES_CHEATS,
    hasSubpage: true
  },
  {
    id: "game-changer-5",
    name: "Game Changer 5 Cricket",
    presents: "Walli Muhammad Modifiers",
    size: "611.5 MB",
    version: "4.1(1)",
    android: "Android 5.1+",
    launched: "Dec 22, 2025",
    lastUpdated: "Dec 22, 2025",
    safe: true,
    category: "Sports",
    about: "Game Changer 5 Cricket Game is a premium, top-level modded and enhanced Cricket simulation game for Android. Optimized for flawless gameplay on all device profiles, this special releases features beautiful customized elements, exclusive scorecards, and gorgeous commentary bundles.",
    downloadUrl: "https://d.apkpure.net/b/APK/com.wallibhai.gc5?version=latest",
    features: [
      "High Quality Stadium Customizations",
      "Staggering New Cutscenes and animations",
      "Big Bash League Teams & Custom scorecards",
      "New ICC scoreboard models & stats tracker",
      "ShotMap fixed with complete layout control",
      "Nets Practice and squad editors fully updated",
      "Dramatically improved match commentary and LBW appeals"
    ],
    hasSubpage: false
  },
  {
    id: "simcity-buildit",
    name: "Simcity Buildit (MOD)",
    presents: "EA Games Custom",
    size: "185.0 MB",
    version: "v1.45 (Patched)",
    android: "Android 6.0+",
    launched: "2025-01-10",
    lastUpdated: "2025-05-15",
    safe: true,
    category: "Simulation",
    about: "The ultimate hyper-realistic city planner simulation where you build your metropolis, govern citizenship demands, and grow industrial sectors. Experience beautiful pre-loaded customization layouts on this special Ranox Studio bundle.",
    isComingSoon: true,
    hasSubpage: false
  },
  {
    id: "bhool-bhulaiya",
    name: "Bhool-Bhulaiya Horror",
    presents: "Ranox Indian Games",
    size: "120.0 MB",
    version: "Alpha v0.1",
    android: "Android 8.0+",
    launched: "Future Release",
    lastUpdated: "Under Active Dev",
    safe: true,
    category: "Adventure",
    about: "Explore dark labyrinth of Indian psychological mystery. A brand new horror exploration project currently under heavy active production by Yuvraj Rangera of RANOX Studio.",
    isComingSoon: true,
    hasSubpage: false
  }
];

export const UPDATES_LIST: UpdateItem[] = [
  {
    id: "gc5-update",
    title: "Game Changer 5 - Premium Edition",
    presenter: "Walli Muhammad",
    version: "v4.1(1)",
    size: "611.5 MB",
    lastUpdate: "Dec 22, 2025",
    supports: "Android 5.1+",
    about: "A masterpiece of custom Android cricket modifications. Game Changer 5 presents top-level graphics, smooth fps optimizations, and licensed club divisions for cricket lovers worldwide.",
    features: [
      "Optimized performance: Far smoother than traditional v4 builds",
      "HQ Stadium custom lighting designs",
      "Integrated Big Bash Scorecard overlay",
      "New modern ICC custom commentary tracks",
      "Complete squad editor mechanics and fully working nets simulator"
    ],
    downloadUrl: "https://d.apkpure.net/b/APK/com.wallibhai.gc5?version=latest"
  }
];

export const FAQS_LIST: FAQItem[] = [
  {
    question: "How to download patches and game mods safely from RGS?",
    answer: [
      "Click on 'Games Store' in our top navigation bar or menu drawer.",
      "Browse through our premium game collection cards (e.g., Real Cricket 20, Indian Bikes Driving 3D, Game Changer 5).",
      "Tap on the game to view full meta information, version history, features, and official links.",
      "Click the prominent yellow/blue 'Download' buttons. Safe, high-speed installation APK/XAPK links will immediately serve your files securely."
    ]
  },
  {
    question: "How do I activate the cellphone cheat codes in Indian Bikes Driving 3D?",
    answer: [
      "Launch Indian Bikes Driving 3D on your smartphone.",
      "Access the standard in-game smartphone menu by clicking its icon on the screen.",
      "Open the dialer pad where you enter custom phone numbers.",
      "Type any of the listed active numbers from our searchable cheat-sheet (e.g., '6666' for G-Wagon, '9191' for Thar, '320' for Jetpack).",
      "Press dial, and watch the item fall from the sky instantly with realistic physical presence!"
    ]
  },
  {
    question: "Are files hosted on Ranox-RGS safe and secure?",
    answer: [
      "Yes, absolutely. Ranox-RGS is dedicated to educational instruction, technical gaming enhancements, and clean, unmodified APK packages.",
      "Every installer link directly references official, checked developer distributions to avoid any dangerous custom scripts or unwanted bloat.",
      "Our site does not serve malicious code, and our simple local cookies are strictly used to secure your app's performance parameters."
    ]
  },
  {
    question: "The searchbar is not showing some specific Games. How to fix?",
    answer: [
      "Ensure you are typing exact terms like 'Cricket', 'Bikes', or 'Change' inside our advanced reactive Searchbar.",
      "If you're looking for cheat codes specifically, use our beautiful dedicated phone cheat panel inside the Indian Bikes Driving 3D page to instantly get the code you need.",
      "Ensure you're using our categorized tabs on the Games Store section to isolate sports, simulation, or coming-soon titles."
    ]
  }
];
