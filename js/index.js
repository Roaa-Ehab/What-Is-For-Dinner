
const recipes = [
  {
    name: "Pad Thai",
    description: "Popular Thai stir-fried noodles with shrimp and peanuts",
    rating: "4.8",
    review: "(445 reviews)",
    prepTime: "20 min",
    cookTime: "15 min",
    servings: "2 people",
    diffculty: "Indermediate",
    cusine: "Asian",
    image: "Images/padThai.png",
    ingredients: [
      "200g rice noodles",
      "200g shrimp, peeled",
      "2 eggs",
      "3 tablespoons tamarind paste",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Bean sprouts",
      "Crushed peanuts",
      "Lime wedges and cilantro"
    ],
    instructions: [
      "Soak rice noodles in warm water for 30 minutes. Drain and set aside.",
      "Mix tamarind paste, fish sauce, and palm sugar to make the sauce.",
      "Heat wok over high heat. Scramble eggs and set aside.",
      "Cook shrimp until pink. Add noodles and sauce, toss for 2-3 minutes.",
      "Add scrambled eggs and bean sprouts. Toss everything together.",
      "Serve topped with crushed peanuts, lime wedges, and cilantro."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "32g",
      carbohydrates: "62g",
      fat: "16g",
      fiber: "4g",
      sodium: "1120mg"
    },
    cheifTips: [
      "Don't oversoak noodles or they'll be mushy",
      "Cook on high heat for authentic wok flavor",
      "Balance sweet, sour, and salty flavors",
      "Prepare all ingredients before starting to cook"
    ]
  },
  {
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk",
    rating: "4.6",
    review: "(289 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    diffculty: "Easy",
    cusine: "Asian",
    image: "Images/vegetableCurry.jpg",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach"
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbohydrates: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg"
    },
    cheifTips: [
      "Add vegetables in order of cooking time needed",
      "Adjust curry powder amount to taste",
      "Use full-fat coconut milk for creamier curry",
      "Add protein like tofu or paneer if desired"
    ]
  },
  {
    name: "Lasagna Bolognese",
    description: "Layered Italian pasta with rich meat sauce and béchamel",
    rating: "4.9",
    review: "(478 reviews)",
    prepTime: "30 min",
    cookTime: "90 min",
    servings: "4 people",
    diffculty: "Intermediate",
    cusine: "Italian",
    image: "Images/Lasagna-Bolognese.jpg",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "400g canned tomatoes",
      "1 onion, diced",
      "2 carrots, diced",
      "500ml béchamel sauce",
      "200g mozzarella, grated",
      "100g parmesan cheese",
      "Fresh basil"
    ],
    instructions: [
      "Cook ground beef with onion and carrots until browned. Add tomatoes and simmer for 30 minutes.",
      "Cook lasagna sheets according to package directions. Drain and set aside.",
      "Preheat oven to 180°C (350°F).",
      "In a baking dish, layer: meat sauce, lasagna sheets, béchamel sauce. Repeat 3-4 times.",
      "Top final layer with béchamel, mozzarella, and parmesan cheese.",
      "Bake for 45 minutes until golden and bubbly. Let rest 10 minutes before serving."
    ],
    nutrition: {
      calories: "680 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "28g",
      fiber: "6g",
      sodium: "920mg"
    },
    cheifTips: [
      "Make bolognese sauce a day ahead for better flavor",
      "Don't skip the resting time after baking",
      "Use fresh pasta sheets for best texture",
      "Freeze leftovers in individual portions"
    ]
  },
  {
    name: "Thai Green Curry",
    description: "Vibrant and aromatic curry with vegetables and coconut milk",
    rating: "4.7",
    review: "(312 reviews)",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    diffculty: "Intermediate",
    cusine: "Asian",
    image: "Images/Thai-Green-Curry.jpg",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves"
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice."
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbohydrates: "22g",
      fat: "26g",
      fiber: "5g",
      sodium: "890mg"
    },
    cheifTips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce"
    ]
  },
  {
    name: "Caesar Salad",
    description: "Classic salad with crispy romaine and creamy dressing",
    rating: "4.4",
    review: "(198 reviews)",
    prepTime: "15 min",
    cookTime: "0 min",
    servings: "2 people",
    diffculty: "Easy",
    cusine: "Mediterranean",
    image: "Images/ceaser.jpg",
    ingredients: [
      "1 large romaine lettuce",
      "1/2 cup Caesar dressing",
      "1/2 cup parmesan cheese, shaved",
      "1 cup croutons",
      "2 anchovy fillets (optional)",
      "Lemon wedges",
      "Black pepper"
    ],
    instructions: [
      "Wash and dry romaine lettuce thoroughly. Tear into bite-sized pieces.",
      "Place lettuce in a large salad bowl.",
      "Add Caesar dressing and toss until evenly coated.",
      "Add croutons and half the parmesan cheese. Toss gently.",
      "Top with remaining parmesan shavings and anchovies if using.",
      "Serve immediately with lemon wedges and fresh black pepper."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "12g",
      carbohydrates: "18g",
      fat: "22g",
      fiber: "3g",
      sodium: "680mg"
    },
    cheifTips: [
      "Use cold, crisp lettuce for best texture",
      "Make homemade croutons for better flavor",
      "Add grilled chicken for a complete meal",
      "Don't dress salad until ready to serve"
    ]
  },
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    rating: "4.5",
    review: "(324 reviews)",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "4 people",
    diffculty: "Easy",
    cusine: "Asian",
    image: "Images/Chicken-stir-fry.jpg",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated"
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil for the sauce.",
      "Heat wok over high heat with oil. Cook chicken until golden, remove and set aside.",
      "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
      "Add vegetables, starting with hardest ones (carrots, broccoli). Cook for 3-4 minutes.",
      "Return chicken to wok, add bell peppers and sauce. Toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles."
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbohydrates: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg"
    },
    cheifTips: [
      "Cut all ingredients before starting to cook",
      "Keep heat high for authentic stir-fry texture",
      "Don't overcrowd the wok or vegetables will steam",
      "Add cashews or peanuts for extra crunch"
    ]
  },
  {
    name: "Greek Moussaka",
    description: "Traditional layered eggplant casserole with lamb",
    rating: "4.8",
    review: "(234 reviews)",
    prepTime: "30 min",
    cookTime: "60 min",
    servings: "4 people",
    diffculty: "Intermediate",
    cusine: "Mediterranean",
    image: "Images/mousaka.jpg",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil"
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving."
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbohydrates: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg"
    },
    cheifTips: [
      "Salt eggplant to remove bitterness",
      "Don't skip the resting time - it helps set the layers",
      "Use ground beef if lamb is unavailable",
      "Make ahead and reheat for easier serving"
    ]
  },
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    rating: "4.5",
    review: "(156 reviews)",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: "2 people",
    diffculty: "Easy",
    cusine: "Mediterranean",
    image: "Images/kinowa.jpg",
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbohydrates: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg"
    },
    cheifTips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },
  {
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings",
    rating: "4.6",
    review: "(421 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    diffculty: "Easy",
    cusine: "American",
    image: "Images/burger.jpg",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments"
    ],
    instructions: [
      "Divide ground beef into 4 equal portions. Form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat. Cook patties for 4-5 minutes per side for medium.",
      "Add cheese slices in the last minute of cooking and cover to melt.",
      "Toast burger buns lightly on the grill or in a pan.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce."
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbohydrates: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg"
    },
    cheifTips: [
      "Don't press down on burgers while cooking - keeps them juicy",
      "Make indent in center to prevent burger from puffing up",
      "Let patties rest for 2-3 minutes before serving",
      "Toast buns for better texture and flavor"
    ]
  },
  {
    name: "BBQ Pulled Pork",
    description: "Slow-cooked tender pork in smoky barbecue sauce",
    rating: "4.7",
    review: "(412 reviews)",
    prepTime: "15 min",
    cookTime: "240 min",
    servings: "4 people",
    diffculty: "Easy",
    cusine: "American",
    image: "Images/bbq.png",
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tablespoons brown sugar",
      "1 tablespoon paprika",
      "1 tablespoon garlic powder",
      "Burger buns",
      "Coleslaw for serving"
    ],
    instructions: [
      "Mix paprika, garlic powder, brown sugar, salt and pepper. Rub all over pork shoulder.",
      "Place pork in slow cooker with apple cider vinegar and 1/2 cup water.",
      "Cook on low for 8 hours or high for 4 hours until meat is very tender.",
      "Remove pork and shred with two forks. Discard excess fat.",
      "Return shredded pork to slow cooker, mix with BBQ sauce.",
      "Serve on toasted buns with coleslaw on top."
    ],
    nutrition: {
      calories: "620 kcal",
      protein: "48g",
      carbohydrates: "52g",
      fat: "22g",
      fiber: "3g",
      sodium: "1180mg"
    },
    cheifTips: [
      "Use pork shoulder for best results - it stays moist",
      "Let pork rest before shredding for juicier meat",
      "Make your own BBQ sauce for better flavor",
      "Leftovers freeze well for up to 3 months"
    ]
  },
  {
    name: "Shrimp Scampi",
    description: "Garlicky shrimp in white wine butter sauce",
    rating: "4.8",
    review: "(356 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    diffculty: "Easy",
    cusine: "Seafood",
    image: "Images/shrimp.png",
    ingredients: [
      "400g large shrimp, peeled",
      "300g linguine pasta",
      "6 cloves garlic, minced",
      "1/2 cup white wine",
      "4 tablespoons butter",
      "2 tablespoons olive oil",
      "Fresh parsley, chopped",
      "Lemon juice and zest",
      "Red pepper flakes"
    ],
    instructions: [
      "Cook linguine according to package directions. Reserve 1 cup pasta water.",
      "Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
      "Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
      "Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
      "Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
      "Garnish with parsley, lemon zest, and serve immediately."
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "36g",
      carbohydrates: "54g",
      fat: "18g",
      fiber: "3g",
      sodium: "620mg"
    },
    cheifTips: [
      "Don't overcook shrimp - they cook very quickly",
      "Use good quality white wine for best flavor",
      "Toss pasta in sauce for maximum flavor absorption",
      "Add extra lemon for bright, fresh taste"
    ]
  },
  {
    name: "Margherita Pizza",
    description: "Classic Italian pizza with fresh mozzarella and basil",
    rating: "4.9",
    review: "(512 reviews)",
    prepTime: "90 min",
    cookTime: "12 min",
    servings: "2 people",
    diffculty: "Easy",
    cusine: "Italian",
    image: "Images/pizza.png",
    ingredients: [
      "300g pizza dough",
      "200g crushed tomatoes",
      "250g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "2 cloves garlic, minced",
      "Salt and pepper to taste",
      "Parmesan cheese for topping"
    ],
    instructions: [
      "Let pizza dough come to room temperature and rest for 1 hour.",
      "Preheat oven to maximum temperature (usually 250°C/480°F).",
      "Mix crushed tomatoes with olive oil, garlic, salt, and pepper for the sauce.",
      "Roll out dough on a floured surface to desired thickness.",
      "Spread tomato sauce, add torn mozzarella pieces, and drizzle with olive oil.",
      "Bake for 10-12 minutes until crust is golden. Top with fresh basil and parmesan."
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "24g",
      carbohydrates: "68g",
      fat: "22g",
      fiber: "4g",
      sodium: "920mg"
    },
    cheifTips: [
      "Use a pizza stone for crispier crust",
      "Don't overload with toppings - less is more",
      "Add basil after baking to keep it fresh",
      "Let dough rest properly for best texture"
    ]
  },
  {
    name: "Teriyaki Chicken Bowl",
    description: "Sweet and savory chicken over rice with vegetables",
    rating: "4.7",
    review: "(367 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "2 people",
    diffculty: "Easy",
    cusine: "Asian",
    image: "Images/teriyaki.png",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "Sesame seeds",
      "Green onions, sliced",
      "1 tablespoon sesame oil"
    ],
    instructions: [
      "Heat sesame oil in a pan. Cook chicken until browned on all sides.",
      "Add teriyaki sauce to chicken, simmer for 5 minutes until sauce thickens.",
      "Meanwhile, steam broccoli and carrots until tender-crisp.",
      "Divide rice between bowls.",
      "Top with teriyaki chicken and steamed vegetables.",
      "Garnish with sesame seeds and green onions. Serve hot."
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "42g",
      carbohydrates: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "1240mg"
    },
    cheifTips: [
      "Use chicken thighs for juicier meat",
      "Make homemade teriyaki sauce for better flavor control",
      "Add edamame for extra protein",
      "Meal prep by cooking rice and chicken ahead"
    ]
  },
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    rating: "4.8",
    review: "(234 reviews)",
    prepTime: "15 min",
    cookTime: "20 min",
    servings: "4 people",
    diffculty: "Easy",
    cusine: "Italian",
    image: "Images/spaghiti.png",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water"
    ],
    instructions: [
      "Bring a large pot of salted water to boil. Cook spaghetti according to package directions until al dente.",
      "While pasta cooks, heat a large skillet over medium heat. Add diced pancetta and cook until crispy, about 5-7 minutes.",
      "In a bowl, whisk together eggs, grated Pecorino Romano, and Parmesan cheese. Add plenty of freshly ground black pepper.",
      "Reserve 1 cup of pasta cooking water before draining. Drain pasta and immediately add to the skillet with pancetta.",
      "Remove skillet from heat. Quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
      "Serve immediately with extra cheese and black pepper on top. Enjoy your authentic carbonara!"
    ],
    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbohydrates: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg"
    },
    cheifTips: [
      "Use room temperature eggs for a smoother sauce consistency",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling",
      "Reserve extra pasta water - it's the secret to perfect creaminess",
      "Freshly grated cheese makes all the difference in flavor",
      "Never add cream - authentic carbonara is made with eggs only"
    ]
  },
  {
    name: "Honey Garlic Salmon",
    description: "Pan-seared salmon with a sweet and savory glaze",
    rating: "4.9",
    review: "(187 reviews)",
    prepTime: "10 min",
    cookTime: "15 min",
    servings: "2 people",
    diffculty: "Easy",
    cusine: "Seafood",
    image: "Images/Honey-Garlic-Salmon-fork.jpg",
    ingredients: [
      "2 salmon fillets (6oz each)",
      "3 tablespoons honey",
      "2 tablespoons soy sauce",
      "4 cloves garlic, minced",
      "1 tablespoon olive oil",
      "1 teaspoon fresh ginger, grated",
      "Sesame seeds for garnish",
      "Green onions, sliced"
    ],
    instructions: [
      "Pat salmon fillets dry with paper towels. Season with salt and pepper.",
      "In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
      "Heat olive oil in a large skillet over medium-high heat.",
      "Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
      "Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
      "Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "35g",
      carbohydrates: "28g",
      fat: "14g",
      fiber: "0g",
      sodium: "720mg"
    },
    cheifTips: [
      "Don't overcook salmon - it should be slightly pink in the center",
      "Use wild-caught salmon for best flavor and nutrition",
      "Let the sauce caramelize slightly for deeper flavor",
      "Pair with steamed broccoli or asparagus for a complete meal"
    ]
  },
  {
    name: "Chicken Tikka Masala",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    rating: "4.7",
    review: "(389 reviews)",
    prepTime: "20 min",
    cookTime: "30 min",
    servings: "4 people",
    diffculty: "Intermediate",
    cusine: "Asian",
    image: "Images/masala.png",
    ingredients: [
      "600g chicken breast, cubed",
      "1 cup plain yogurt",
      "2 tablespoons tikka masala paste",
      "400ml coconut cream",
      "1 onion, diced",
      "4 cloves garlic, minced",
      "2 tablespoons ginger, grated",
      "400g canned tomatoes",
      "Fresh cilantro for garnish"
    ],
    instructions: [
      "Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
      "Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
      "In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
      "Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
      "Stir in coconut cream and remaining yogurt. Add chicken back to the pan.",
      "Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "38g",
      carbohydrates: "24g",
      fat: "22g",
      fiber: "4g",
      sodium: "760mg"
    },
    cheifTips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice"
    ]
  }
];

var oldValue;
  var randomIndex;
function randomRecpie(){
    
    while(randomIndex==oldValue){
      randomIndex=Math.floor(Math.random()*recipes.length);   
    }
     oldValue = randomIndex;
     var ingrid="";
     for(var i=1;i<recipes[randomIndex].ingredients.length;i++){
        ingrid+=` <li>
                                            <span class="me-3 no-list badge badge-primary badge-pill">${i}</span>
                                            <span id="ingredient-1 " class="fg-black">${recipes[randomIndex].ingredients[i]}</span>
                                        </li>`;
     }

     var instruct='';
     for(var i=0 ;i<recipes[randomIndex].instructions.length;i++){
        instruct+=` <li class="d-flex align-items-center">
                                            <span class="me-3 fs-lg fw-bold no-list badge badge-primary px-6 py-5 rounded-8">${i+1}</span>
                                            <span id="instruction-1"class="fg-black">${recipes[randomIndex].instructions[i]}</span>
                                        </li>`;
     }
    var chiefTip = '';

for (var i = 0; i < recipes[randomIndex].cheifTips.length; i++) {
    chiefTip += `<div class="tips border-0 border-start border-5 d-flex align-items-center border-warning rounded-5 alert alert-warning" role="alert">
        <i class="fa-solid fa-circle-check" style="color: rgb(225, 113, 0);"></i>
        <span class="fg-3">${recipes[randomIndex].cheifTips[i]}</span>
    </div>`;
}
//     document.getElementById('recpie-card').innerHTML=`
//     <div class="recpie-img-section col-12 md:col-6 position-relative">
//                     <img id="recipeImg" class="recpie-img object-fit-cover" src="${recipes[randomIndex].image}" alt="Pad Thai">

//                     <div class="position-absolute bg-white top-0 start-0 m-7 px-5 py-3 rounded-pill bg-body">
//                         <i class="fa-solid fa-star" style="color: rgb(255, 212, 59);"></i>
//                         <strong class="fs-md fg-black" id="rating">${recipes[randomIndex].rating}</strong>
//                         <small class="fs-md fg-secondary" id="reviews fs-md fg-secondary">${recipes[randomIndex].review}</small>
//                     </div>

//                     <div class="position-absolute bg-white bottom-0 start-0 end-0 mx-7 mb-6 px-2 py-5 d-flex rounded bg-body shadow-sm">
//                         <div class="d-flex flex-row justify-content-around align-items-center w-100 py-2 px-2">
//                             <div class="prep-time lh-1 text-center d-flex flex-column">
//                                 <i class="fa-solid fs-lg fa-clock mb-2" style="color: rgb(225, 113, 0);"></i>
//                                 <p class="mb-1 text-muted fs-sm fg-secondary">Prep Time</p>
//                                 <h6 id="prepTime" class="fs-md fg-black fw-bold mb-0">${recipes[randomIndex].prepTime}</h6>
//                             </div>

//                             <div class="prep-time lh-1 text-center d-flex flex-column">
//                                 <i class="fa-solid fs-lg fa-fire-burner mb-2" style="color:#fb2c36;"></i>
//                                 <p class="mb-1 text-muted fs-sm fg-secondary">Cook Time</p>
//                                 <h6 id="cookTime" class="fs-md fw-bold fg-black mb-0">${recipes[randomIndex].cookTime}</h6>
//                             </div>

//                             <div class="prep-time lh-1 text-center d-flex flex-column">
//                                 <i class="fa-solid fs-lg fa-users mb-2" style="color:#2b7fff;"></i>
//                                 <p class="mb-1 text-muted fs-sm fg-secondary">Servings</p>
//                                 <h6 id="serving" class="fs-md fw-bold fg-black mb-0">${recipes[randomIndex].servings}</h6>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 <div class="recpie-details col-12 md:col-6 p-10 d-flex flex-column">
//                     <div>
//                         <div class="d-flex justify-content-end gap-2 mb-2 md:d-none">
//                             <button type="button" class="card-btn saved-btn btn-icon theme-primary btn-solid" aria-label="Save">
//                                 <i class="fa-solid fa-bookmark" style="color: rgb(225, 113, 0);"></i>
//                             </button>
//                             <button type="button" class="card-btn share-btn btn-icon theme-primary btn-solid" aria-label="Share">
//                                 <i class="fa-solid fa-share-nodes" style="color: rgb(225, 113, 0);"></i>
//                             </button>
//                         </div>

//                         <div>
//                             <span id="difficulty" class="badge badge-subtle bg-success bg-20 theme-success">${recipes[randomIndex].diffculty}</span>
//                             <span id="cuisine" class="badge badge-subtle bg-primary bg-20 theme-primary mx-2">${recipes[randomIndex].cusine}</span>
//                         </div>

//                         <div class="d-flex flex-column md:flex-row justify-content-between align-items-start gap-3 mt-2">
//                             <h3 id="recpie-name" class="fw-bold fg-black fs-2xl">${recipes[randomIndex].name}</h3>

//                             <div class="d-none md:d-flex gap-2">
//                                 <button type="button" class="card-btn saved-btn btn-icon theme-primary btn-solid" aria-label="Save">
//                                     <i class="fa-solid fa-bookmark" style="color: rgb(225, 113, 0);"></i>
//                                 </button>
//                                 <button type="button" class="card-btn share-btn btn-icon theme-primary btn-solid" aria-label="Share">
//                                     <i class="fa-solid fa-share-nodes" style="color: rgb(225, 113, 0);"></i>
//                                 </button>
//                             </div>
//                         </div>

//                         <p id="recpie-desc" class="fs-lg fg-secondary">${recipes[randomIndex].description}</p>

//                         <ul class=" nav nav-tabs nav-fill flex-nowrap w-100" role="tablist">
//                             <li class=" nav-item" role="presentation">
//                                 <button class="tab-nav fg-3 nav-link active px-1 py-2 md:fs-md text-nowrap" data-bs-toggle="tab" data-bs-target="#ingredients" type="button" role="tab">
//                                     <i class="fa-solid fa-list-check "></i> Ingredients
//                                 </button>
//                             </li>
//                             <li class="nav-item" role="presentation">
//                                 <button class="tab-nav fg-3 nav-link px-1 py-2 md:fs-md text-nowrap" data-bs-toggle="tab" data-bs-target="#instructions" type="button" role="tab">
//                                     <i class="fa-solid fa-book-open"></i> Instructions
//                                 </button>
//                             </li>
//                             <li class="nav-item" role="presentation">
//                                 <button class="tab-nav fg-3 nav-link px-1 py-2 md:fs-md text-nowrap" data-bs-toggle="tab" data-bs-target="#nutrition" type="button" role="tab">
//                                     <i class="fa-solid fa-chart-pie"></i> Nutrition
//                                 </button>
//                             </li>
//                             <li class="nav-item" role="presentation">
//                                 <button class="tab-nav fg-3 nav-link px-1 py-2 md:fs-md text-nowrap" data-bs-toggle="tab" data-bs-target="#chief-tips" type="button" role="tab">
//                                     <i class="fa-solid fa-lightbulb"></i> Chef's Tips
//                                 </button>
//                             </li>
//                         </ul>

//                         <div class="tab-content tab-box my-4 rounded-4">
//                             <div class="tab-pane show active" id="ingredients" role="tabpanel">
//                                 <div class="ingredients-inner p-4 rounded-7 overflow-y-auto">
//                                     <ol class="mb-5 list-unstyled d-flex flex-column gap-6 py-3 px-4">
//                                        ${ingrid}
                                       
//                                     </ol>
//                                 </div>
//                             </div>

//                             <div class="tab-pane" id="instructions" role="tabpanel">
//                                 <div class="p-4 rounded-7 overflowy-auto">
//                                     <ol class="mb-0 list-unstyled d-flex flex-column gap-6">
//                                        ${instruct}
                                        
//                                     </ol>
//                                 </div>
//                             </div>

//                             <div class="tab-pane" id="nutrition" role="tabpanel">
//                                 <div class="p-4 rounded-7 overflowy-auto">
//                                     <ol class="row mb-0 list-unstyled g-4">
//                                         <li class="col-12 md:col-6">
//                                             <div class="stats-bg d-flex align-items-center justify-content-between gap-3 px-5 py-7 rounded bg-body shadow-sm h-100">
//                                                 <div>
//                                                     <span class="stats-1 me-3 no-list badge rounded px-4 py-4">
//                                                         <i class="fa-solid fs-md fa-fire" style="color: rgb(225, 113, 0);"></i>
//                                                     </span>
//                                                     <span id="nutrition-name-1"class="fg-4 fw-bold">Calories</span>
//                                                 </div>
//                                                 <p id="nutrition-amount-1" class="mb-0 fg-black fw-bolder ">${recipes[randomIndex].nutrition.calories}</p>
//                                             </div>
//                                         </li>
//                                         <li class="col-12 md:col-6">
//                                             <div class="stats-bg d-flex align-items-center justify-content-between gap-3 px-5 py-7 rounded bg-body shadow-sm h-100">
//                                                 <div>
//                                                     <span class="stats-2 me-3 no-list badge badge-primary rounded px-3 py-4">
//                                                         <i class="fa-solid fg-primary fs-md fa-dumbbell"></i>
//                                                     </span>
//                                                     <span id="nutrition-name-2"class="fg-4 fw-bold">Protein</span>
//                                                 </div>
//                                                 <p id="nutrition-amount-2" class="fg-black fw-bolder mb-0">${recipes[randomIndex].nutrition.protein}</p>
//                                             </div>
//                                         </li>
//                                         <li class="col-12 md:col-6">
//                                             <div class="stats-bg d-flex align-items-center justify-content-between gap-3 px-5 py-7 rounded bg-body shadow-sm h-100">
//                                                 <div>
//                                                     <span class="stats-3 me-3 no-list badge badge-primary rounded px-4 py-4">
//                                                         <i class="fa-solid fs-md fg-warning fa-wheat-awn"></i>
//                                                     </span>
//                                                     <span id="nutrition-name-3"class="fg-4 fw-bold">Carbohydrates</span>
//                                                 </div>
//                                                 <p id="nutrition-amount-3" class="fg-black fw-bolder mb-0">${recipes[randomIndex].nutrition.carbohydrates}</p>
//                                             </div>
//                                         </li>
//                                         <li class="col-12 md:col-6">
//                                             <div class="stats-bg d-flex align-items-center justify-content-between gap-3 px-5 py-7 rounded bg-body shadow-sm h-100">
//                                                 <div>
//                                                     <span class="stats-4 me-3 no-list badge badge-primary rounded px-4 py-4">
//                                                         <i class="fa-solid fs-md fg-danger fa-droplet"></i>
//                                                     </span>
//                                                     <span id="nutrition-name-4"class="fg-4 fw-bold">Fat</span>
//                                                 </div>
//                                                 <p id="nutrition-amount-4" class="fg-black fw-bolder mb-0">${recipes[randomIndex].nutrition.fat}</p>
//                                             </div>
//                                         </li>
//                                         <li class="col-12 md:col-6">
//                                             <div class="stats-bg d-flex align-items-center justify-content-between gap-3 px-5 py-7 rounded bg-body shadow-sm h-100">
//                                                 <div>
//                                                     <span class="stats-5 me-3 no-list badge badge-primary rounded px-4 py-4">
//                                                         <i class="fa-solid fs-md fg-success fa-seedling"></i>
//                                                     </span>
//                                                     <span id="nutrition-name-5"class="fg-4 fw-bold">Fiber</span>
//                                                 </div>
//                                                 <p id="nutrition-amount-5" class="fg-black fw-bolder mb-0">${recipes[randomIndex].nutrition.fiber}</p>
//                                             </div>
//                                         </li>
//                                         <li class="col-12 md:col-6">
//                                             <div class="stats-bg d-flex align-items-center justify-content-between gap-3 px-5 py-7 rounded bg-body shadow-sm h-100">
//                                                 <div>
//                                                     <span class="stats-6 me-3 no-list badge badge-primary rounded px-4 py-4">
//                                                         <i class="fa-solid fs-md fa-cube" style="color: rgb(169, 0, 92);"></i>
//                                                     </span>
//                                                     <span id="nutrition-name-6"class="fg-4 fw-bold">Sodium</span>
//                                                 </div>
//                                                 <p id="nutrition-amount-6" class="fg-black fw-bolder mb-0">${recipes[randomIndex].nutrition.sodium}</p>
//                                             </div>
//                                         </li>
//                                     </ol>
//                                 </div>
//                             </div>

//                             <div class="tab-pane" id="chief-tips" role="tabpanel">
//                                 <div class="d-flex flex-column gap-5">
//                                    ${chiefTip}
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     <div class="d-flex flex-column mt-auto">
//                         <hr class="ingredient-divider mt-5">
// <button id="random-recipe" onclick="randomRecpie()" type="button" class="random-recpie btn-try border-0 theme-primary btn-solid btn-styled py-4 px-5 mt-2 align-self-start">
//                             <i class="fa-solid fa-arrows-rotate" style="color: rgb(255, 255, 255);"></i>
//                             Try Another Recpie
//                         </button>
//                     </div>
//                 </div>
    
//     `;
    
   document.getElementById("recpieImg").src=recipes[randomIndex].image;
document.getElementById("rating").innerHTML=recipes[randomIndex].rating;
document.getElementById("nutrition-amount-1").innerHTML=recipes[randomIndex].nutrition.calories;
document.getElementById("nutrition-amount-2").innerHTML=recipes[randomIndex].nutrition.protein;
document.getElementById("nutrition-amount-3").innerHTML=recipes[randomIndex].nutrition.carbohydrates;
document.getElementById("nutrition-amount-4").innerHTML=recipes[randomIndex].nutrition.fat;
document.getElementById("nutrition-amount-5").innerHTML=recipes[randomIndex].nutrition.fiber;
document.getElementById("nutrition-amount-6").innerHTML=recipes[randomIndex].nutrition.sodium;
document.getElementById("reviews").innerHTML=recipes[randomIndex].review;
document.getElementById("prepTime").innerHTML=recipes[randomIndex].prepTime;
document.getElementById("cookTime").innerHTML=recipes[randomIndex].cookTime;
document.getElementById("serving").innerHTML=recipes[randomIndex].servings;
document.getElementById("difficulty").innerHTML=recipes[randomIndex].diffculty;
document.getElementById("cuisine").innerHTML=recipes[randomIndex].cusine;
document.getElementById("recpie-name").innerHTML=recipes[randomIndex].name;
document.getElementById("recpie-desc").innerHTML=recipes[randomIndex].description;
document.getElementById("ingredient-list").innerHTML=ingrid;
document.getElementById("instruction-list").innerHTML = instruct;
document.getElementById("chief-tip").innerHTML=chiefTip;

}

