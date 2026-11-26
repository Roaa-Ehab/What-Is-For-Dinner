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
    nutrition: [
      {
        name: "Calories",
        amount: "540 kcal"
      },
      {
        name: "Protein",
        amount: "32g"
      },
      {
        name: "Carbohydrates",
        amount: "62g"
      },
      {
        name: "Fat",
        amount: "16g"
      },
      {
        name: "Fiber",
        amount: "4g"
      },
      {
        name: "Sodium",
        amount: "1120mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "380 kcal"
      },
      {
        name: "Protein",
        amount: "14g"
      },
      {
        name: "Carbohydrates",
        amount: "48g"
      },
      {
        name: "Fat",
        amount: "16g"
      },
      {
        name: "Fiber",
        amount: "12g"
      },
      {
        name: "Sodium",
        amount: "480mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "680 kcal"
      },
      {
        name: "Protein",
        amount: "42g"
      },
      {
        name: "Carbohydrates",
        amount: "58g"
      },
      {
        name: "Fat",
        amount: "28g"
      },
      {
        name: "Fiber",
        amount: "6g"
      },
      {
        name: "Sodium",
        amount: "920mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "420 kcal"
      },
      {
        name: "Protein",
        amount: "26g"
      },
      {
        name: "Carbohydrates",
        amount: "22g"
      },
      {
        name: "Fat",
        amount: "26g"
      },
      {
        name: "Fiber",
        amount: "5g"
      },
      {
        name: "Sodium",
        amount: "890mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "320 kcal"
      },
      {
        name: "Protein",
        amount: "12g"
      },
      {
        name: "Carbohydrates",
        amount: "18g"
      },
      {
        name: "Fat",
        amount: "22g"
      },
      {
        name: "Fiber",
        amount: "3g"
      },
      {
        name: "Sodium",
        amount: "680mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "320 kcal"
      },
      {
        name: "Protein",
        amount: "34g"
      },
      {
        name: "Carbohydrates",
        amount: "18g"
      },
      {
        name: "Fat",
        amount: "12g"
      },
      {
        name: "Fiber",
        amount: "5g"
      },
      {
        name: "Sodium",
        amount: "840mg"
      }
    ],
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
    review: "234 reviews",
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
    nutrition: [
      {
        name: "Calories",
        amount: "580 kcal"
      },
      {
        name: "Protein",
        amount: "36g"
      },
      {
        name: "Carbohydrates",
        amount: "32g"
      },
      {
        name: "Fat",
        amount: "32g"
      },
      {
        name: "Fiber",
        amount: "8g"
      },
      {
        name: "Sodium",
        amount: "820mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "480 kcal"
      },
      {
        name: "Protein",
        amount: "18g"
      },
      {
        name: "Carbohydrates",
        amount: "58g"
      },
      {
        name: "Fat",
        amount: "20g"
      },
      {
        name: "Fiber",
        amount: "10g"
      },
      {
        name: "Sodium",
        amount: "540mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "650 kcal"
      },
      {
        name: "Protein",
        amount: "38g"
      },
      {
        name: "Carbohydrates",
        amount: "42g"
      },
      {
        name: "Fat",
        amount: "35g"
      },
      {
        name: "Fiber",
        amount: "2g"
      },
      {
        name: "Sodium",
        amount: "920mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "620 kcal"
      },
      {
        name: "Protein",
        amount: "48g"
      },
      {
        name: "Carbohydrates",
        amount: "52g"
      },
      {
        name: "Fat",
        amount: "22g"
      },
      {
        name: "Fiber",
        amount: "3g"
      },
      {
        name: "Sodium",
        amount: "1180mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "520 kcal"
      },
      {
        name: "Protein",
        amount: "36g"
      },
      {
        name: "Carbohydrates",
        amount: "54g"
      },
      {
        name: "Fat",
        amount: "18g"
      },
      {
        name: "Fiber",
        amount: "3g"
      },
      {
        name: "Sodium",
        amount: "620mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "580 kcal"
      },
      {
        name: "Protein",
        amount: "24g"
      },
      {
        name: "Carbohydrates",
        amount: "68g"
      },
      {
        name: "Fat",
        amount: "22g"
      },
      {
        name: "Fiber",
        amount: "4g"
      },
      {
        name: "Sodium",
        amount: "920mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "540 kcal"
      },
      {
        name: "Protein",
        amount: "42g"
      },
      {
        name: "Carbohydrates",
        amount: "58g"
      },
      {
        name: "Fat",
        amount: "14g"
      },
      {
        name: "Fiber",
        amount: "4g"
      },
      {
        name: "Sodium",
        amount: "1240mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "520 kcal"
      },
      {
        name: "Protein",
        amount: "28g"
      },
      {
        name: "Carbohydrates",
        amount: "62g"
      },
      {
        name: "Fat",
        amount: "18g"
      },
      {
        name: "Fiber",
        amount: "3g"
      },
      {
        name: "Sodium",
        amount: "680mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "380 kcal"
      },
      {
        name: "Protein",
        amount: "35g"
      },
      {
        name: "Carbohydrates",
        amount: "28g"
      },
      {
        name: "Fat",
        amount: "14g"
      },
      {
        name: "Fiber",
        amount: "0g"
      },
      {
        name: "Sodium",
        amount: "720mg"
      }
    ],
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
    nutrition: [
      {
        name: "Calories",
        amount: "450 kcal"
      },
      {
        name: "Protein",
        amount: "38g"
      },
      {
        name: "Carbohydrates",
        amount: "24g"
      },
      {
        name: "Fat",
        amount: "22g"
      },
      {
        name: "Fiber",
        amount: "4g"
      },
      {
        name: "Sodium",
        amount: "760mg"
      }
    ],
    cheifTips: [
      "Marinate chicken overnight for deeper flavor",
      "Use full-fat coconut cream for richest sauce",
      "Adjust spice level by varying the tikka paste amount",
      "Serve with naan bread and basmati rice"
    ]
  }
];

function randomRecpie(){
    const randomIndex = Math.floor(Math.random() * recipes.length);
    return recipes[randomIndex];


}

function showRecpie(recpie){
document.getElementById("recpie-name").innerHTML=recpie.name;
document.getElementById("recpie-desc").innerHTML=recpie.description;
document.getElementById("prepTime").innerHTML=recpie.prepTime;
document.getElementById("cookTime").innerHTML=recpie.cookTime;
document.getElementById("serving").innerHTML=recpie.servings;
document.getElementById("difficulty").innerHTML=recpie.diffculty;
document.getElementById("cuisine").innerHTML=recpie.cusine;
document.getElementById("rating").innerHTML=recpie.rating;
document.getElementById("reviews").innerHTML=recpie.review;
document.getElementById("recipeImg").src = recpie.image;

}

function showIngredients(recipe) {
    recipe.ingredients.forEach(function(ingredient, index) {
        document.getElementById(`ingredient-${index + 1}`).innerHTML = ingredient;
    });
}

function showInstructions(recipe) {
    recipe.instructions.forEach(function(instruction, index) {
        document.getElementById(`instruction-${index + 1}`).innerHTML = instruction;
    });
}
function showNutrition(recipe) {
    recipe.nutrition.forEach(function(item, index) {
        document.getElementById(`nutrition-name-${index + 1}`).innerHTML = item.name;
        document.getElementById(`nutrition-amount-${index + 1}`).innerHTML = item.amount;
    });
}

function showTips(recipe) {
    recipe.cheifTips.forEach(function(tip, index) {
        document.getElementById(`tip-${index + 1}`).innerHTML = tip;
    });
}
function showRandomRecipe() {
    const recipe = randomRecpie();

    showRecpie(recipe);
    showIngredients(recipe);
    showInstructions(recipe);
    showTips(recipe);
    showNutrition(recipe);
}
document.getElementById("random-recipe").addEventListener("click", showRandomRecipe);