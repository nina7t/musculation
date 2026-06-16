export const recipes = [
  {
    id: 1,
    name: "Bowl protéiné poulet",
    category: "Déjeuner",
    calories: 550,
    protein: 45,
    carbs: 45,
    fat: 20,
    prepTime: 20,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    ingredients: ["200g poulet", "100g quinoa", "légumes verts"],
    instructions: ["Cuire le quinoa", "Griller le poulet", "Assembler"]
  },
  {
    id: 2,
    name: "Smoothie banane whey",
    category: "Snack",
    calories: 280,
    protein: 25,
    carbs: 35,
    fat: 5,
    prepTime: 5,
    image: "https://images.unsplash.com/photo-1553530979-7ee52a2670c4?w=400",
    ingredients: ["1 banane", "30g whey", "250ml lait"],
    instructions: ["Mixer tous les ingrédients"]
  },
  {
    id: 3,
    name: "Saumon patate douce",
    category: "Dîner",
    calories: 480,
    protein: 38,
    carbs: 42,
    fat: 18,
    prepTime: 30,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
    ingredients: ["200g saumon", "200g patate douce", "asperges"],
    instructions: ["Cuire la patate douce", "Griller le saumon"]
  }
];

export const weeklyPlan = {
  lundi: { breakfast: 1, lunch: 1, dinner: 3 },
  mardi: { breakfast: 2, lunch: 1, dinner: 3 },
  mercredi: { breakfast: 2, lunch: 1, dinner: 1 }
};
