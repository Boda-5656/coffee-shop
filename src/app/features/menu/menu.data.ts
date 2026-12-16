import { Category } from '../../shared/models/category.model';
import { MenuItem } from '../../shared/models/menu-item.model';

export const HOTDRINKS: MenuItem[] = [
  { id: 'hot-1', image: 'assets/images/Classic_Espresso.jpg', name: 'Classic Espresso', price: 55, displayPrice: '55 L.E', description: 'Rich and bold single-origin espresso with a perfect golden crema.' },
  { id: 'hot-2', image: 'assets/images/Velvet_Cappuccino.jpg', name: 'Velvet Cappuccino', price: 70, displayPrice: '70 L.E', description: 'Silky steamed milk layered over intense espresso, topped with thick foam.' },
  { id: 'hot-3', image: 'assets/images/Caramel_Latte.jpg', name: 'Caramel Latte', price: 60, displayPrice: '60 L.E', description: 'Smooth espresso blended with steamed milk and sweet caramel drizzle.' },
  { id: 'hot-4', image: 'assets/images/Premium_Matcha.jpg', name: 'Premium Matcha', price: 75, displayPrice: '75 L.E', description: 'Authentic Japanese matcha whisked to perfection with creamy oat milk.' },
  { id: 'hot-5', image: 'assets/images/Royal_Hot_Choco.jpg', name: 'Royal Hot Choco', price: 65, displayPrice: '65 L.E', description: 'Decadent dark chocolate melted into rich milk, topped with whipped cream.' },
  { id: 'hot-6', image: 'assets/images/Spiced_Chai_Latte.jpg', name: 'Spiced Chai Latte', price: 60, displayPrice: '60 L.E', description: 'Aromatic blend of cinnamon, cardamom, and ginger with frothy milk.' }
];

export const COLDDRINKS: MenuItem[] = [
  { id: 'cold-1', image: 'assets/images/Iced_Americano.jpg', name: 'Iced Americano', price: 50, displayPrice: '50 L.E', description: 'Bold espresso shot poured over ice, delivering a rich and invigorating chill.' },
  { id: 'cold-2', image: 'assets/images/Mocha_Frappe.jpg', name: 'Mocha Frappe', price: 75, displayPrice: '75 L.E', description: 'Blended iced coffee with chocolate, topped with whipped cream and drizzle.' },
  { id: 'cold-3', image: 'assets/images/Strawberry_Smoothie.jpg', name: 'Strawberry Smoothie', price: 65, displayPrice: '65 L.E', description: 'Fresh strawberries blended with yogurt and ice for a refreshing fruity delight.' },
  { id: 'cold-4', image: 'assets/images/Lemon_Mint_Cooler.jpg', name: 'Lemon Mint Cooler', price: 45, displayPrice: '45 L.E', description: 'Zesty fresh lemon juice combined with crushed mint and sparkling ice.' },
  { id: 'cold-5', image: 'assets/images/Iced_Matcha_Latte.jpg', name: 'Iced Matcha Latte', price: 70, displayPrice: '70 L.E', description: 'Premium matcha whisked with cold milk and ice for a smooth earthy sip.' },
  { id: 'cold-6', image: 'assets/images/Blueberry_Smoothy.jpg', name: 'Blueberry Smoothy', price: 60, displayPrice: '60 L.E', description: 'Creamy smoothie made with fresh blueberries, yogurt, and a hint of honey.' }
];

export const JUICES: MenuItem[] = [
  { id: 'juice-1', image: 'assets/images/Fresh_Orange.jpg', name: 'Fresh Orange', price: 40, displayPrice: '40 L.E', description: 'Pure squeezed orange juice, bursting with vitamin C and natural sweetness.' },
  { id: 'juice-2', image: 'assets/images/Mango_Tango.jpg', name: 'Mango Tango', price: 55, displayPrice: '55 L.E', description: 'Tropical mango blended to perfection, delivering a rich and creamy taste.' },
  { id: 'juice-3', image: 'assets/images/Watermelon_Splash.jpg', name: 'Watermelon Splash', price: 35, displayPrice: '35 L.E', description: 'Light and hydrating watermelon juice, the ultimate summer cooler.' },
  { id: 'juice-4', image: 'assets/images/Green_Detox.jpg', name: 'Green Detox', price: 60, displayPrice: '60 L.E', description: 'A healthy blend of apple, kiwi, spinach, and ginger for a fresh cleanse.' },
  { id: 'juice-5', image: 'assets/images/Berry_Bliss.jpg', name: 'Berry Bliss', price: 50, displayPrice: '50 L.E', description: 'A vibrant mix of strawberries, blueberries, and raspberries, packed with antioxidants.' },
  { id: 'juice-6', image: 'assets/images/Pina_Colada.jpg', name: 'Pina Colada', price: 65, displayPrice: '65 L.E', description: 'A tropical fusion of fresh pineapple and coconut milk, bringing the beach to you.' }
];

export const DESSERTS: MenuItem[] = [
  { id: 'dessert-1', image: 'assets/images/Choco_Lava_Cake.jpg', name: 'Choco Lava Cake', price: 85, displayPrice: '85 L.E', description: 'Warm chocolate cake with a gooey melting center, served with vanilla ice cream.' },
  { id: 'dessert-2', image: 'assets/images/New_York_Cheesecake.jpg', name: 'New York Cheesecake', price: 75, displayPrice: '75 L.E', description: 'Classic creamy baked cheesecake with a buttery graham crust and berry coulis.' },
  { id: 'dessert-3', image: 'assets/images/Tiramisu_Royal.jpg', name: 'Tiramisu Royal', price: 90, displayPrice: '90 L.E', description: 'Authentic Italian delight layered with espresso-soaked ladyfingers and mascarpone.' },
  { id: 'dessert-4', image: 'assets/images/Red_Velvet_Slice.jpg', name: 'Red Velvet Slice', price: 70, displayPrice: '70 L.E', description: 'Moist crimson cocoa cake layered with smooth and tangy cream cheese frosting.' },
  { id: 'dessert-5', image: 'assets/images/Creme_Brulee.jpg', name: 'Creme Brulee', price: 80, displayPrice: '80 L.E', description: 'Rich vanilla custard base topped with a contrasting layer of hard caramelized sugar.' },
  { id: 'dessert-6', image: 'assets/images/Mixed_Berry_Tart.jpg', name: 'Mixed Berry Tart', price: 65, displayPrice: '65 L.E', description: 'Crisp pastry shell filled with velvety custard and topped with fresh seasonal berries.' }
];

export const COMBOS: MenuItem[] = [
  { id: 'combo-1', image: 'assets/images/The_Classic_Combo.jpg', name: 'The Classic Combo', price: 150, displayPrice: '150 L.E', description: 'Juicy beef burger, crispy golden fries, and a refreshing large soft drink.' },
  { id: 'combo-2', image: 'assets/images/Family_Feast_Pack.jpg', name: 'Family Feast Pack', price: 450, displayPrice: '450 L.E', description: '4 delicious burgers, 2 large fries, 8 pieces of spicy nuggets, and 4 drinks.' },
  { id: 'combo-3', image: 'assets/images/Pizza_Lovers_Deal.jpg', name: "Pizza Lover's Deal", price: 300, displayPrice: '300 L.E', description: 'Two medium pizzas, cheesy garlic bread, and a 1.5L soda for the ultimate game night.' },
  { id: 'combo-4', image: 'assets/images/Healthy_Bowl_Duo.jpg', name: 'Healthy Bowl Duo', price: 180, displayPrice: '180 L.E', description: 'Two fresh Mediterranean grain bowls with grilled chicken, side salad, and detox water.' },
  { id: 'combo-5', image: 'assets/images/Breakfast_Bundle.jpg', name: 'Breakfast Bundle', price: 120, displayPrice: '120 L.E', description: 'Fluffy pancakes, two eggs any style, crispy bacon, hash browns, and freshly brewed coffee.' },
  { id: 'combo-6', image: 'assets/images/Movie_Night_Special.jpg', name: 'Movie Night Special', price: 34, displayPrice: '34 L.E', description: 'Loaded cheese nachos, 3 mini sliders, sweet potato fries, and two chocolate milkshakes.' }
];

export const BURGERS: MenuItem[] = [
  { id: 'burger-1', image: 'assets/images/The_Classic_Cheese.jpg', name: 'The Classic Cheese', price: 150, displayPrice: '150 L.E', description: 'Pure beef patty, melted cheddar cheese, crisp lettuce, tomato, and signature golden fries.' },
  { id: 'burger-2', image: 'assets/images/Double_Bacon_BBQ.jpg', name: 'Double Bacon BBQ', price: 220, displayPrice: '220 L.E', description: 'Two juicy patties, crispy smoked bacon, smoky BBQ sauce, onion rings, and curly fries.' },
  { id: 'burger-3', image: 'assets/images/Crispy_Chicken_Deluxe.jpg', name: 'Crispy Chicken Deluxe', price: 175, displayPrice: '175 L.E', description: 'Fried chicken breast fillet, coleslaw, pickles, spicy mayo, served with crinkle-cut fries.' },
  { id: 'burger-4', image: 'assets/images/Spicy_Jalapeno_Beast.jpg', name: 'Spicy Jalapeño Beast', price: 190, displayPrice: '190 L.E', description: 'Beef patty topped with pepper jack cheese, fresh jalapeños, and spicy ranch. Paired with wedges.' },
  { id: 'burger-5', image: 'assets/images/Mushroom_Swiss.jpg', name: 'Mushroom Swiss', price: 180, displayPrice: '180 L.E', description: 'Sautéed mushrooms, melted Swiss cheese, garlic aioli on a brioche bun. Served with shoestring fries.' },
  { id: 'burger-6', image: 'assets/images/Sweet_Potato_Chicken.jpg', name: 'Sweet Potato Chicken', price: 165, displayPrice: '165 L.E', description: 'Grilled chicken breast, honey mustard sauce, avocado, and a side of crispy sweet potato fries.' }
];

export const CATEGORIES: Category[] = [
  { id: 'hot', name: 'Hot Drinks', icon: 'fa-mug-hot', data: HOTDRINKS },
  { id: 'cold', name: 'Cold Drinks', icon: 'fa-glass-water', data: COLDDRINKS },
  { id: 'juice', name: 'Fresh Juice', icon: 'fa-lemon', data: JUICES },
  { id: 'dessert', name: 'Desserts', icon: 'fa-cake-candles', data: DESSERTS },
  { id: 'combo', name: 'Special Combo', icon: 'fa-utensils', data: COMBOS },
  { id: 'burger', name: 'Burgers & Fries', icon: 'fa-burger', data: BURGERS }
];

export type { Category, MenuItem };