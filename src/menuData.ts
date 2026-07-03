export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  extras?: string[];
};

export type MenuCategory = {
  category: string;
  items: MenuItem[];
  note?: string;
};

export const menuData: MenuCategory[] = [
  {
    category: "Breakfast",
    items: [
      { name: "Toast and choice of preserve", price: "£3.00" },
      { name: "Porridge with banana and honey", price: "£5.50" },
      { name: "Gluten-free waffles or pancakes", description: "served with maple syrup and fresh berries", price: "£7.50", extras: ["Add bacon — £2.50", "Add ice cream — £1.50"] },
      { name: "Smashed avocado and poached egg on toasted sourdough", price: "£7.95", extras: ["Double up — £11.00"] },
      { name: "Smoked salmon and scrambled eggs on toast", price: "£10.50" },
      { name: "Scrambled eggs on toast", price: "£6.50" },
      { name: "Scrambled eggs and baked beans on toast", price: "£7.50" },
      { name: "Rarebit served with bacon and egg", price: "£8.95" },
      { name: "Sausage bap or bacon bap", price: "£5.95", extras: ["Add egg — £0.60"] },
      { name: "Ultimate breakfast bap", description: "Bacon, sausage, egg and hash brown", price: "£6.95" },
      { name: "Full English", description: "1 egg, 2 bacon, 1 sausage, grilled tomato, beans, mushroom and toast", price: "£9.95" },
      { name: "Big Breakfast", description: "2 eggs, 2 bacon, 2 sausages, grilled tomato, beans, mushroom, toast, black pudding and hash browns", price: "£11.95" },
      { name: "Veggie Breakfast", description: "1 egg, 2 veggie sausages, grilled tomato, beans, mushroom, hash browns and toast", price: "£9.95" },
      { name: "Vegan Breakfast", description: "Smashed avocado on sourdough, grilled tomatoes, mushrooms and vegan sausages", price: "£9.95" },
    ]
  },
  {
    category: "Brunch",
    items: [
      { name: "Omelette", description: "Choice of two: mushroom, onion, tomato, cheese or ham. Served with chips and salad", price: "£9.50" },
      { name: "Eaten Jenga", description: "French toast: 9 French-toast sticks served with Nutella dip", price: "£9.50" },
    ]
  },
  {
    category: "Jacket Potatoes",
    note: "Fillings: Tuna, feta, beans, bacon, cheese, blue cheese, prawns, mushrooms, beef chilli, smashed avocado, coronation chicken, coleslaw",
    items: [
      { name: "1 filling", price: "£6.00" },
      { name: "2 fillings", price: "£6.50" },
      { name: "3 fillings", price: "£7.00" },
    ]
  },
  {
    category: "Greek Gyros",
    items: [
      { name: "Pork or chicken gyros wrap", price: "£7.00" },
      { name: "Pork or chicken gyros plate", price: "£12.95" },
      { name: "Chicken souvlaki wrap", price: "£7.00" },
      { name: "Chicken souvlaki plate", price: "£12.95" },
      { name: "Halloumi gyros", price: "£7.00" },
      { name: "Halloumi plate", price: "£12.95" },
    ]
  },
  {
    category: "Greek Yoghurt Bowls",
    items: [
      { name: "Greek yoghurt with fruits, granola and honey", price: "£6.50" },
      { name: "Greek yoghurt with pistachio paste, fruits, granola and honey", price: "£7.50" },
      { name: "Greek yoghurt with almonds, walnuts, peanut butter and honey", price: "£7.50" },
    ]
  },
  {
    category: "Burgers",
    items: [
      { name: "Cheese Burger", price: "£12.00" },
      { name: "New Yorker", price: "£13.50" },
      { name: "The Hot One", price: "£13.50" },
      { name: "Reuben Burger", price: "£14.00" },
    ]
  },
  {
    category: "Sandwiches",
    note: "Choose white or brown bread, bap or panini. Meal Deal: Choose a sandwich and add soup or chips for £3 extra, or add crisps and a soft drink for £3 extra.",
    items: [
      { name: "Tuna", price: "£5.95" },
      { name: "Tuna and cucumber", price: "£5.95" },
      { name: "Prawn and avocado", price: "£5.95" },
      { name: "Tuna melt", price: "£5.95" },
      { name: "Brie and cranberry", price: "£5.95" },
      { name: "Bacon, brie and cranberry", price: "£5.95" },
      { name: "Piri-piri chicken", price: "£5.95" },
      { name: "Coronation chicken", price: "£5.95" },
      { name: "Meatballs and mozzarella", price: "£5.95" },
      { name: "Reuben", price: "£5.95" },
      { name: "Blue cheese and mushroom", price: "£5.95" },
      { name: "BLT", price: "£5.95" },
      { name: "Fishfinger", price: "£5.95" },
      { name: "Bacon and goat’s cheese", price: "£5.95" },
      { name: "Tomato, mozzarella and pesto", price: "£5.95" },
      { name: "Turkey club", price: "£5.95" },
      { name: "Extra filling", price: "£0.60" },
    ]
  },
  {
    category: "Coffees",
    items: [
      { name: "Latte", price: "£3.25" },
      { name: "Cappuccino", price: "£3.25" },
      { name: "Flat white", price: "£3.25" },
      { name: "Espresso", price: "£2.00" },
      { name: "Americano", price: "£3.25" },
      { name: "Iced coffee", price: "£3.50" },
      { name: "Freddo espresso", price: "£3.50" },
      { name: "Freddo cappuccino", price: "£3.80" },
      { name: "Frappe", price: "£3.50" },
      { name: "Mocha", price: "£3.50" },
      { name: "Syrups", price: "£0.50" },
      { name: "Alternative milk", price: "£0.40" },
    ]
  },
  {
    category: "Tea and Hot Chocolate",
    items: [
      { name: "Loose tea", description: "Selection of loose tea; ask for details", price: "£2.60" },
      { name: "Hot chocolate", description: "Classic or white chocolate served with marshmallows and cream", price: "£3.50" },
    ]
  }
];
