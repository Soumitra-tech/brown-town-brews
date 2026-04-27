// CATEGORY IMAGE IMPORTS
import breakfastImg from "../assets/coffee1.jpg";
import soupsImg from "../assets/food.webp";
import specialsImg from "../assets/mezza.jpg";
import pizzaImg from "../assets/pizza.webp";
import indianImg from "../assets/food1.webp";
import asianImg from "../assets/sushi.webp";
import dessertsImg from "../assets/sweet.webp";
import beveragesImg from "../assets/latte.webp";


// BEVERAGE IMAGE IMPORTS
import cappuccinoImg from "../assets/coffee1.jpg";
import matchaImg from "../assets/macha.jpg";
import roseTeaImg from "../assets/rose.jpg";

// ALL DAY  BRAKFAST IMPORTS
import masalaOmeletteImg from "../assets/egg.jpg";
import bunMaskaImg from "../assets/bun.jpg";
import eggImg from "../assets/egg1.jpg";
import avaImg from "../assets/ava.jpg";
import pancakeImg from "../assets/pancake.jpg";

//SOUPS & SALADS
import soupImg from "../assets/tom.jpg";
import saladImg from "../assets/salad.jpg";
import mineImg from "../assets/mine.jpg";

// BT SPECIALS
import iceImg from "../assets/ice.jpg";
import burgerImg from "../assets/burger.jpg";
import mezzeImg from "../assets/mezza.jpg";

// PIZZA & PASTA
import MpizzaImg from "../assets/pizza.jpg";
import penneImg from "../assets/penne.jpg";
import chickenImg from "../assets/chicken.jpg";

// INDIAN MAINS
import butterImg from "../assets/butter.jpg";
import tikkaImg from "../assets/tikka.jpg";
import dalImg from "../assets/dal.jpg";

//ASIAN DELIGHTS
import sabjiImg from "../assets/sabji.jpg";
import sujiImg from "../assets/suji.jpg";
import thaiImg from "../assets/thai.jpg";

//Dessert
import tiramisuImg from "../assets/tiramisu.jpg";
import milkshakeImg from "../assets/milk.jpg";
import chocoImg from "../assets/choco.jpg";

export const categories = [
  { id: "breakfast", label: "All Day Breakfast", icon: breakfastImg },
  { id: "soups-salads", label: "Soups & Salads", icon: soupsImg },
  { id: "bt-specials", label: "BT Specials", icon: specialsImg },
  { id: "pizza-pasta", label: "Pizza & Pasta", icon: pizzaImg },
  { id: "indian", label: "Indian Mains", icon: indianImg },
  { id: "asian", label: "Asian Delights", icon: asianImg },
  { id: "desserts", label: "Desserts", icon: dessertsImg },
  { id: "beverages", label: "Coffee & Beverages", icon: beveragesImg },
];

export const menuItems = [
  // Breakfast
  {
    id: "1",
    name: "Irani Bun Maska",
    description: "Soft buttered bun served with cutting chai — a timeless classic",
    price: 95,
    category: "breakfast",
    diet: "veg",
    spice: 0,
    isChefSpecial: true,
    badge: "Most Popular",
    image: bunMaskaImg 
  },
  {
    id: "2",
    name: "Eggs Benedict",
    description: "Poached eggs on toasted muffin with hollandaise sauce",
    price: 245,
    category: "breakfast",
    diet: "non-veg",
    spice: 0,
    image: eggImg
  },
  {
    id: "3",
    name: "Avocado Toast",
    description: "Smashed avocado with cherry tomatoes on sourdough",
    price: 225,
    category: "breakfast",
    diet: "vegan",
    spice: 1,
    image: avaImg
  },
  {
    id: "4",
    name: "Masala Omelette",
    description: "Fluffy three-egg omelette with onions, tomatoes & green chillies",
    price: 165,
    category: "breakfast",
    diet: "non-veg",
    spice: 2,
    image: masalaOmeletteImg
  },
  {
    id: "5",
    name: "Pancake Stack",
    description: "Fluffy buttermilk pancakes with maple syrup and fresh berries",
    price: 210,
    category: "breakfast",
    diet: "veg",
    spice: 0,
    image: pancakeImg
  },

  // Soups & Salads
  {
    id: "6",
    name: "Tom Yum Soup",
    description: "Spicy Thai lemongrass soup with mushrooms",
    price: 195,
    category: "soups-salads",
    diet: "veg",
    spice: 3,
    image: soupImg
  },
  {
    id: "7",
    name: "Caesar Salad",
    description: "Crisp romaine, parmesan, croutons with classic dressing",
    price: 245,
    category: "soups-salads",
    diet: "non-veg",
    spice: 0,
    image: saladImg
  },
  {
    id: "8",
    name: "Minestrone",
    description: "Hearty Italian vegetable soup with pasta and herbs",
    price: 175,
    category: "soups-salads",
    diet: "veg",
    spice: 0,
    image: mineImg
  },

  // BT Specials
  {
    id: "9",
    name: "BT Special Cold Coffee",
    description: "Our signature cold brew blended with cream and secret spices",
    price: 295,
    category: "bt-specials",
    diet: "veg",
    spice: 0,
    isChefSpecial: true,
    badge: "Signature",
    image: iceImg
  },
  {
    id: "10",
    name: "Brown Town Burger",
    description: "Double-stacked smash burger with caramelized onions & house sauce",
    price: 345,
    category: "bt-specials",
    diet: "non-veg",
    spice: 1,
    image: burgerImg
  },
  {
    id: "11",
    name: "BT Mezze Platter",
    description: "Hummus, baba ganoush, falafel & warm pita bread",
    price: 395,
    category: "bt-specials",
    diet: "veg",
    spice: 1,
    image: mezzeImg
  },

  // Pizza & Pasta
  {
    id: "12",
    name: "Truffle Mushroom Pizza",
    description: "Wild mushrooms, truffle oil, mozzarella on thin crust",
    price: 425,
    category: "pizza-pasta",
    diet: "veg",
    spice: 0,
    image: MpizzaImg
  },
  {
    id: "13",
    name: "Penne Arrabbiata",
    description: "Spicy tomato sauce with garlic, chilli flakes & fresh basil",
    price: 295,
    category: "pizza-pasta",
    diet: "veg",
    spice: 2,
    image: penneImg
  },
  {
    id: "14",
    name: "Chicken Alfredo",
    description: "Creamy parmesan sauce with grilled chicken and fettuccine",
    price: 345,
    category: "pizza-pasta",
    diet: "non-veg",
    spice: 0,
    image: chickenImg
  },

  // Indian Mains
  {
    id: "15",
    name: "Butter Chicken",
    description: "Tender chicken in rich tomato-cream gravy with kasuri methi",
    price: 375,
    category: "indian",
    diet: "non-veg",
    spice: 1,
    image: butterImg
  },
  {
    id: "16",
    name: "Paneer Tikka Masala",
    description: "Chargrilled cottage cheese in smoky bell pepper gravy",
    price: 325,
    category: "indian",
    diet: "veg",
    spice: 2,
    image: tikkaImg
  },
  {
    id: "17",
    name: "Dal Makhani",
    description: "Slow-cooked black lentils in creamy buttery gravy",
    price: 275,
    category: "indian",
    diet: "veg",
    spice: 1,
    image: dalImg
  },

  // Asian
  {
    id: "18",
    name: "Pad Thai",
    description: "Stir-fried rice noodles with tamarind sauce & crushed peanuts",
    price: 325,
    category: "asian",
    diet: "veg",
    spice: 1,
    image: sabjiImg
  },
  {
    id: "19",
    name: "Sushi Platter",
    description: "Assorted maki rolls with wasabi, ginger & soy sauce",
    price: 495,
    category: "asian",
    diet: "non-veg",
    spice: 1,
    image:sujiImg
  },
  {
    id: "20",
    name: "Thai Green Curry",
    description: "Aromatic coconut curry with bamboo shoots and Thai basil",
    price: 345,
    category: "asian",
    diet: "veg",
    spice: 2,
    image: thaiImg
  },

    // Desserts
  { 
    id: "21", 
    name: "Tiramisu",
     description: "Espresso-soaked ladyfingers layered with mascarpone cream",
      price: 160, 
      category: "desserts", 
      diet: "veg", 
      spice: 0, 
      isChefSpecial: true, 
      badge: "Must Try",
      image: tiramisuImg
     },
  { 
    id: "22", 
    name: "Tres Leches Milk Cake", 
    description: "Three-milk soaked sponge with whipped cream & caramel drizzle", 
    price: 235, 
    category: "desserts", 
    diet: "veg", 
    spice: 0, 
    isChefSpecial: true,
     badge: "Fan Favourite",
     image: milkshakeImg
    },
  {
     id: "23", 
     name: "Chocolate Lava Cake",
      description: "Warm molten chocolate cake with vanilla ice cream",
       price: 225,
        category: "desserts", 
        diet: "veg", 
        spice: 0,
        image: chocoImg
      },

  // Beverages with images
  {
    id: "24",
    name: "Cappuccino",
    description: "Rich espresso with velvety steamed milk foam",
    price: 175,
    category: "beverages",
    diet: "veg",
    spice: 0,
    image: cappuccinoImg,
  },
  {
    id: "25",
    name: "Matcha Latte",
    description: "Ceremonial grade matcha whisked with oat milk",
    price: 225,
    category: "beverages",
    diet: "vegan",
    spice: 0,
    image: matchaImg,
  },
  {
    id: "26",
    name: "Rose Cardamom Chai",
    description: "Fragrant chai infused with rose petals and cardamom",
    price: 145,
    category: "beverages",
    diet: "veg",
    spice: 0,
    image: roseTeaImg,
  },
];

export const reviews = [
  { id: 1, name: "Priya Sharma", rating: 5, text: "Absolutely love the ambiance and the Irani Bun Maska is to die for! Best café in town.", date: "2 weeks ago" },
  { id: 2, name: "Arjun Mehta", rating: 5, text: "The cold coffee is unmatched. I've tried cafés across the city, and Brown Town wins every time.", date: "1 month ago" },
  { id: 3, name: "Sarah Chen", rating: 4, text: "Great sushi and excellent coffee — an unexpected but perfect combination. Love the vibe!", date: "3 weeks ago" },
  { id: 4, name: "Ravi Patel", rating: 5, text: "Their Tres Leches is heavenly. The staff is warm and the roastery setup is so cool to watch.", date: "1 week ago" },
  { id: 5, name: "Ananya Desai", rating: 4, text: "Perfect spot for brunch! The avocado toast and matcha latte combo is my weekend ritual.", date: "2 months ago" },
];

export const brewingMethods = [
  { name: "Aero Press", description: "Clean, smooth extraction with full-bodied flavour. Quick and versatile for the modern coffee lover.", icon: "⏳" },
  { name: "French Press", description: "Full immersion brewing for a rich, bold cup. The classic method that lets the oils shine through.", icon: "🫖" },
  { name: "Pour Over V60", description: "Precision-brewed for delicate, nuanced flavours. Each cup is a meditation in patience and craft.", icon: "☕" },
];
