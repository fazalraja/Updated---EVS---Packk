// ==========================================================================
// NOVA PUBLICATIONS - EVS CURRICULUM DATA BANK
// ==========================================================================
// This is the clean and simple static data bank for the entire website.
// It is structured logically as:
// CLASS
//  └── CHAPTER
//       └── VIDEO and ACTIVITIES
//
// You can easily add new classes, rename chapters, or update paths here!
// ==========================================================================
// 1. DATA MODELS (Class -> Chapter -> Video and Activities)
// ==========================================================================

class EVSVideo {
  constructor(title, path) {
    this.title = title || "🎬 Animation";
    this.path = path;
  }
}

class EVSFlipbook {
  constructor(title, path) {
    this.title = title || "📖 Flipbook";
    this.path = path;
  }
}

class EVSActivity {
  constructor(title, path, bg = "#fdf4ff", border = "#d946ef", mode = "mcq") {
    this.title = title || "🧩 Activity";
    this.path = path;
    this.bg = bg;
    this.border = border;
    this.mode = mode;
  }
}

class EVSChapter {
  constructor(title, image, video, flipbook, activities = [], subtitles = []) {
    this.title = title;
    this.image = image || "assets/images/chapter-body.svg";
    this.video = video;
    this.flipbook = flipbook;
    this.activities = activities;
    this.subtitles = subtitles;
  }
}

class EVSClass {
  constructor(name, chapters = []) {
    this.name = name;
    this.chapters = chapters;
  }
}

// ==========================================================================
// NOVA PUBLICATIONS - EVS CURRICULUM DATA BANK
// ==========================================================================
// This is the clean and simple static data bank for the entire website.
// It is structured logically as:
// Class -> Chapter -> Video and Activities
//
// You can easily add new classes, rename chapters, or update paths here!
const evsData = {
  "class1": new EVSClass("Class 1", [
    new EVSChapter(
      "Chapter 1: My Body & Health 🧑",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 1! 🌟",
        "Let's learn all about My Body & Health! 🧑",
        "Brush your teeth twice a day to keep them shining! 🦷",
        "Bathing daily keeps germs far away! 🛀"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Plants Around Us 🌿",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 2! 🌟",
        "Let's learn all about Plants Around Us! 🌿",
        "Plants give us cool shade, fresh air, and sweet fruits! 🌳",
        "Always water young saplings to help them grow strong! 💧"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Animals - Our Friends 🐶",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 3! 🌟",
        "Let's learn all about our Animal Friends! 🐶",
        "Cows give us healthy milk, and dogs guard our homes! 🐄🐕",
        "Be kind and always feed birds and animals! 🥣🐾"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Water & Weather 💧💨",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 4! 🌟",
        "Let's learn all about Water & Weather! 💧",
        "Every living plant and animal needs fresh water to live! 🦌🌱",
        "Never leave taps running empty. Save every drop! 🚰"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Save Our Earth 🌍",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 5! 🌟",
        "Let's learn how to Save Our Earth! 🌍",
        "Always throw trash inside public bins! 🗑️",
        "Plant young trees to make our home green! ♻️🌳"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Air We Breathe 🍃",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 6! 🌟",
        "Let's learn all about Air We Breathe! 🍃",
        "Clean, fresh air is healthy for our young lungs! 💨",
        "Trees help filter the air and keep it pure! 🌳"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Food & Nutrition 🍎",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 7! 🌟",
        "Let's learn all about Food & Nutrition! 🍎",
        "Eat plenty of green vegetables and sweet fresh fruits! 🥦🍓",
        "Avoid eating lots of street junk food! 🍬🍟"
      ]
    ),
    new EVSChapter(
      "Chapter 8: Forests & Habitats 🌳",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 1/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 1/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 1/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 1/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 1 - Chapter 8! 🌟",
        "Let's learn about Forests and Animal Homes! 🌳",
        "Wild animals make their cozy homes in deep forests! 🦁🐼",
        "Protecting forests keeps our wildlife safe! 🌿🐻"
      ]
    ),
  ]),

  "class2": new EVSClass("Class 2", [
    new EVSChapter(
      "Chapter 1: Our Outer Organs 🧑",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 1! 🌟",
        "Let's learn about Our Outer Body Parts! 🧑",
        "Hands help us write and write, legs help us jump and run! 🏃‍♂️",
        "Wash your hands with soap before every tasty meal! 🧼"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Types of Plants 🌳",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 2! 🌟",
        "Let's learn about Different Types of Plants! 🌳",
        "Huge woody plants are Trees, while smaller ones are Shrubs and Herbs! 🌿",
        "Climbers need support, like grapevines climbing upwards! 🍇"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Domestic & Wild Animals 🦁",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 3! 🌟",
        "Let's learn about Domestic & Wild Animals! 🦁",
        "Domestic helpers like horses and cows live close to us on farms! 🐎🐄",
        "Wild beasts like lions and tigers stay in deep woods! 🌲🐯"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Sources of Water 🌧️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 4! 🌟",
        "Let's learn about the Sources of Water! 🌧️",
        "Rain is the primary source of water on our beautiful planet! 🌧️",
        "Rivers run down high mountains to bring sweet water to valleys! 🏔️"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Keeping Earth Clean 🧹",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 5! 🌟",
        "Let's learn how to Keep Earth Clean! 🌍",
        "Avoid littering chocolate wrappers and plastic cups on streets! 🍬",
        "Use playful cloth bags instead of single-use plastic wrappers! 🛍️"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Clean Air Habits 💨",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 6! 🌟",
        "Let's learn Clean Air Habits! 💨",
        "Keep your room windows open to let fresh breezes sweep in! 🪟",
        "Avoid burning dry leaves, which creates unhealthy black smoke! 🍂"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Fresh & Safe Meals 🍇",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 7! 🌟",
        "Let's learn about Fresh & Safe Meals! 🍇",
        "Always wash sweet fruits under clean tap water before eating! 🍓",
        "Keep cooked food items fully covered to protect them from flies! 🦟"
      ]
    ),
    new EVSChapter(
      "Chapter 8: Protecting Wildlife 🐼",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 2/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 2/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 2/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 2/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 2 - Chapter 8! 🌟",
        "Let's learn about Protecting Wildlife! 🐼",
        "Forest fires destroy the green nests of beautiful birds! 🪵🐦",
        "Be kind: protecting trees protects our animal friends' homes! 🌳❤️"
      ]
    ),
  ]),

  "class3": new EVSClass("Class 3", [
    new EVSChapter(
      "Chapter 1: Our Sense Organs 👀",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 1! 🌟",
        "Let's learn about Our 5 Sense Organs! 👀👃👂👅🖐️",
        "Eyes see the rainbow, ears hear the chimes, nose smells the roses! 🌈",
        "Keep your ears clean and protect your eyes from sharp items! 🛡️"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Parts of a Plant 🍃",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 2! 🌟",
        "Let's learn the Parts of a Plant! 🍃",
        "Roots anchor inside the soil, stems carry sap, leaves cook! 🌱",
        "Flowers turn into juicy fruits with small seeds inside! 🍎"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Food Habits of Animals 🐼",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 3! 🌟",
        "Let's learn about Animal Food Habits! 🍌🥛🍖",
        "Herbivores eat grass, Carnivores eat meat, Omnivores eat both! 🐄🦁🐻",
        "Pandas love sweet bamboo, and monkeys love yellow bananas! 🐼🍌"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Forms of Water ❄️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 4! 🌟",
        "Let's learn the Three Forms of Water! ❄️💧💨",
        "Ice is Solid, Water is Liquid, and Steam is Gas! 🧊🥛♨️",
        "Heating turns ice to liquid water, and freezing turns it back! 🌡️"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Reduce, Reuse, Recycle ♻️",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 5! 🌟",
        "Let's learn the 3 R's: Reduce, Reuse, Recycle! ♻️",
        "Reduce plastic toys, Reuse old bottles, Recycle paper sheets! 🍾📰",
        "Small acts make a huge difference in saving our planet! 🌍"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Properties of Air 🌬️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 6! 🌟",
        "Let's learn the Properties of Air! 🌬️",
        "Air has weight, occupies space, and is present everywhere! 🎈",
        "Wind is moving air that helps colorful kites fly high! 🪁"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Healthy Eating Habits 🥗",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 7! 🌟",
        "Let's learn Healthy Eating Habits! 🥗",
        "Eat a balanced diet with rice, lentils, milk, and greens! 🍚🥛🥦",
        "Chew your food slowly and avoid watching TV while eating! 📺"
      ]
    ),
    new EVSChapter(
      "Chapter 8: The Forest Canopy 🌲",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 3/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 3/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 3/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 3/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 3 - Chapter 8! 🌟",
        "Let's explore the Forest Canopy layers! 🌲",
        "Tall treetops form a green umbrella called the canopy! 🌂🌳",
        "Monkeys, tree frogs, and bright toucans live in these high twigs! 🐸🐦"
      ]
    ),
  ]),

  "class4": new EVSClass("Class 4", [
    new EVSChapter(
      "Chapter 1: The Human Skeleton 🦴",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 1! 🌟",
        "Let's learn about the Human Skeleton & Bones! 🦴",
        "Bones protect soft inner organs and give support to stand straight! 🛡️",
        "Drink warm milk daily to make your bones strong! 🥛🦴"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Plants Cook Food ☀️",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 2! 🌟",
        "Let's learn about Photosynthesis! ☀️🌱",
        "Green leaves cook food using water, carbon dioxide, and sunlight! 🧪🍃",
        "Leaves are famously known as the Kitchen of the Plant! 🍳"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Homes of Animals 🦅",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 3! 🌟",
        "Let's learn about Animal Homes & Nests! 🦅🕳️🕸️",
        "Birds weave cozy nests, spiders spin webs, and rabbits dig burrows! 🐦🕸️🐰",
        "Never disturb nests or eggs. Let them stay cozy and safe! 🥚❤️"
      ]
    ),
    new EVSChapter(
      "Chapter 4: The Water Cycle 🌧️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 4! 🌟",
        "Let's study the beautiful Water Cycle! 🌧️⛅🌊",
        "Evaporation ➔ Condensation ➔ Precipitation makes fresh rain! 💨☁️🌧️",
        "This dynamic cycle keeps refreshing Earth's water endlessly! 🔄"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Say No to Plastic 🚫",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 5! 🌟",
        "Let's take a pledge: Say No to Plastic! 🚫🥤🛍️",
        "Plastic never dissolves and poisons our green earth and blue seas! 🌊🐢",
        "Switch to steel bottles and reusable canvas bags today! 🎒🍼"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Air Pollution 🏭",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 6! 🌟",
        "Let's learn about Air Pollution! 🏭🚗💨",
        "Smoke from factories and cars make the air dirty and toxic! 🏭",
        "Planting trees helps absorb bad gases and releases pure oxygen! 🌳"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Energy from Food 🔋",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 7! 🌟",
        "Let's learn how Food gives us Energy! 🔋🍖🍞",
        "Carbohydrates and fats act as fuel for playing and running! 🌾🍯",
        "Proteins help repair our skin and muscles when we get hurt! 💪"
      ]
    ),
    new EVSChapter(
      "Chapter 8: Endangered Species 🐼",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 4/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 4/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 4/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 4/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 4 - Chapter 8! 🌟",
        "Let's protect Endangered Species! 🐼🐯🦅",
        "Giant Pandas, Bengal Tigers, and Sea Turtles are disappearing! 🐅🐢",
        "Saving habitats is key to preventing extinction! 🌳🏡"
      ]
    ),
  ]),

  "class5": new EVSClass("Class 5", [
    new EVSChapter(
      "Chapter 1: The Human Heart 🫀",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 1! 🌟",
        "Let's learn about the Human Heart! 🫀",
        "Your heart pumps red blood to every tiny cell in your body! 💓",
        "Running and playing keeps your heart muscle strong and healthy! 🏃‍♂️⚡"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Seed Germination 🌱",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 2! 🌟",
        "Let's study Seed Germination! 🌱💧🪵",
        "Seeds need air, water, and warm sunshine to wake up and sprout! ☀️💧",
        "A tiny root shoots downward while a green leaf grows upward! 🌿"
      ]
    ),
    new EVSChapter(
      "Chapter 3: The Animal Kingdom 🦁",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 3! 🌟",
        "Let's explore the vast Animal Kingdom! 🦁🦅🐠🕷️",
        "Animals are divided into Vertebrates (with backbone) and Invertebrates! 🦖🕷️",
        "Fishes, birds, reptiles, and mammals are vertebrates! 🐠Mammals feed babies! 🐄"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Rainwater Harvesting 🌧️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 4! 🌟",
        "Let's master Rainwater Harvesting! 🌧️🏺🏡",
        "Collect rooftop rain in underground tubes to use it later! 🏠💧",
        "Harvesting water fights summer drought and saves ground water! 🌾"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Global Warming 🌍",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 5! 🌟",
        "Let's learn about Global Warming! 🌍🌡️🔥",
        "Excessive exhaust gases trap heat, warming our blue planet! 🏭🚗",
        "Switch to solar/wind energy and plant forests to cool Earth down! ☀️🌳"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Atmosphere Layers 🌤️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 6! 🌟",
        "Let's travel through the Layers of Atmosphere! 🌤️🚀",
        "Troposphere, Stratosphere, Mesosphere, Thermosphere, Exosphere! 🌍🛰️",
        "The protective ozone layer is in the Stratosphere, blocking harsh sun! ☀️"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Digesting Our Food 🦷",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 7! 🌟",
        "Let's study the Digestive System! 🦷👅🍽️",
        "Digestion begins in the mouth, breaks down in the stomach! 👄🍳",
        "Nutrients are absorbed in the long intestines for fuel! 🩸"
      ]
    ),
    new EVSChapter(
      "Chapter 8: Save Our Forests 🌲",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 5/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 5/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 5/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 5/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 5 - Chapter 8! 🌟",
        "Let's protect and Save Our Forests! 🌲🐻🍄",
        "Deforestation leads to heavy soil erosion and severe climate change! 🪓",
        "Planting saplings and avoiding forest wood cutting saves wildlife! 🌳🦊"
      ]
    ),
  ]),

  "class6": new EVSClass("Class 6", [
    new EVSChapter(
      "Chapter 1: Food Components 🌾",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 1! 🌟",
        "Let's study the essential Components of Food! 🌾🍎🥛",
        "Carbohydrates, Fats, Proteins, Vitamins, Minerals, and Roughage! 🥦🍯",
        "A healthy balanced diet is key to full growth! 🌟"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Sorting Materials 📦",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 2! 🌟",
        "Let's learn Sorting Materials into Groups! 📦🔍",
        "We sort objects based on appearance, hardness, and solubility! 🪵💎",
        "Some items float on water (dry leaves) while heavy stones sink! 🪨"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Habitats & Adaptations 🐪",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 3! 🌟",
        "Let's learn about Habitats and Adaptations! 🐪🐟🐼",
        "Camels store water in desert heat, fishes breathe with gills in seas! 🐪🌊",
        "Adaptation helps living things survive their unique home climates! 🏡"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Garbage In, Garbage Out ♻️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 4! 🌟",
        "Let's practice Garbage In, Garbage Out! ♻️📦🍂",
        "Separate wet green wastes for compost, and dry plastics for recycling! 🗑️",
        "Vermicomposting using redworms makes rich organic soil feed! 🪱🌱"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Water Conservation 🚰",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 5! 🌟",
        "Let's save water with Water Conservation! 🚰💧",
        "Repair leaking pipes, close running taps, and practice drip watering! 🚰",
        "Conserving water protects future generations from droughts! 🌾"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Separation of Substances ⚗️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 6! 🌟",
        "Let's learn the Separation of Mixtures! ⚗️🥛🌾",
        "Handpicking, Winnowing, Sieving, Sedimentation, and Filtration! 🌾☕",
        "Filtration separates sand from water cleanly! 💧"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Human Body Joints 💪",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 7! 🌟",
        "Let's learn about Human Body Joints! 💪🦵🦴",
        "Ball and socket joints at shoulders, hinge joints at elbows and knees! 🎳🚪",
        "Joints let our bones bend and rotate dynamically! 🏃‍♂️⚡"
      ]
    ),
    new EVSChapter(
      "Chapter 8: The Forest Understory 🍄",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 6/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 6/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 6/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 6/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 6 - Chapter 8! 🌟",
        "Let's explore the Forest Understory layer! 🍄🐆🌿",
        "Below the tall trees sits the dark, humid forest understory layer! 🐆",
        "Ferns, wild mushrooms, frogs, and colorful jaguars live here! 🐸🍄"
      ]
    ),
  ]),

  "class7": new EVSClass("Class 7", [
    new EVSChapter(
      "Chapter 1: Nutrition in Animals 🐆",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 1! 🌟",
        "Let's study Nutrition in Animals! 🐆🐄🦌",
        "Digestion breakdown, ingestion types, and nutrient absorptions! 🍽️",
        "Grass-eating ruminants chew the cud in two steps dynamically! 🐄🔄"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Plants Adaptation 🏜️",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 2! 🌟",
        "Let's study Plant Adaptations! 🏜️🌵🐳",
        "Cactus leaves turn into needles to prevent water loss in deserts! 🏜️",
        "Water lilies have flat floating leaves with stomata on top! 🪷"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Weather, Climate, Life ⛈️",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 3! 🌟",
        "Let's learn about Weather & Climate! ⛈️❄️🏜️",
        "Polar bears have thick white fur, and penguins huddle to stay warm! 🐻‍❄️🐧",
        "Climate adaptions let animal species survive extreme temperatures! 🌡️"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Soil Properties 🪱",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 4! 🌟",
        "Let's explore Soil Properties and Layers! 🪱🌱🪨",
        "Clayey, Sandy, and Loamy soils! Humus keeps soil fertile! 🍃🌻",
        "Earthworms tunnel in soil, aerating it and acting as farmers' friends! 🪱"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Saving Green Covers 🌳",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 5! 🌟",
        "Let's preserve our Saving Green Covers! 🌳✨",
        "Afforestation prevents topsoil from blowing away in heavy wind! 💨",
        "Trees release water vapor, bringing rainfall to nearby farming lands! 🌧️"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Winds, Storms, Cyclones 🌪️",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 6! 🌟",
        "Let's study Winds, Storms, and Cyclones! 🌪️⛈️",
        "High wind speed is accompanied by reduced air pressure! 🌬️",
        "Warm air rises up, creating low-pressure centers where cyclones spin! 🌀"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Respiration in Organisms 🫁",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 7! 🌟",
        "Let's learn Respiration in Organisms! 🫁🐟🕷️",
        "Aerobic vs Anaerobic respiration! Humans breathe through lungs! 🫁",
        "Fishes utilize gills, while tiny insects breathe via spiracles! 🐟🕷️"
      ]
    ),
    new EVSChapter(
      "Chapter 8: The Forest Floor 🪲",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 7/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 7/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 7/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 7/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 7 - Chapter 8! 🌟",
        "Let's explore the mysterious Forest Floor! 🪲🍂🕷️",
        "The bottom-most layer where leaves decompose into rich dark soil! 🍂",
        "Mushrooms, snails, centipedes, and insects live in this floor litter! 🍄🪲"
      ]
    ),
  ]),

  "class8": new EVSClass("Class 8", [
    new EVSChapter(
      "Chapter 1: Crop Production 🌾",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter1/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter1/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter1/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter1/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 1! 🌟",
        "Let's study Crop Production and Management! 🌾🚜",
        "Sowing seeds, adding manure, watering systems, and grain storages! 🌾",
        "Drip irrigation saves precious water by dripping directly on roots! 💧"
      ]
    ),
    new EVSChapter(
      "Chapter 2: Microorganisms 🦠",
      "assets/images/chapter-plants.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter2/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter2/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter2/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter2/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 2! 🌟",
        "Let's study Microorganisms: Friend and Foe! 🦠🔍",
        "Yeast makes bread fluffy, while bad germs cause dry cough and fever! 🍞🦠",
        "Always wash hands to prevent harmful bacterial infections! 🧼"
      ]
    ),
    new EVSChapter(
      "Chapter 3: Conservation of Wildlife 🐆",
      "assets/images/chapter-animals.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter3/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter3/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter3/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter3/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 3! 🌟",
        "Let's learn the Conservation of Plants & Animals! 🐆🌳",
        "National parks and sanctuaries protect endangered forest wildlife! 🏞️🐯",
        "Deforestation causes species to lose their natural homes! 🪓🐼"
      ]
    ),
    new EVSChapter(
      "Chapter 4: Pollution of Air & Water 🏭",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter4/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter4/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter4/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter4/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 4! 🌟",
        "Let's learn about Pollution of Air and Water! 🏭☣️🌊",
        "Acid rain damages historic marble monuments like the Taj Mahal! ⛈️",
        "Sewage dumps poison river waters, killing helpless marine life! 🐟🤢"
      ]
    ),
    new EVSChapter(
      "Chapter 5: Resource Management 💡",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter5/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter5/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter5/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter5/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 5! 🌟",
        "Let's study Natural Resource Management! 💡⛽🌳",
        "Coal and petroleum are exhaustible fossil resources that pollute! ⛽🛢️",
        "Switch to solar and wind turbines to secure sustainable energy! ☀️🌬️"
      ]
    ),
    new EVSChapter(
      "Chapter 6: Combustions & Flames 🔥",
      "assets/images/chapter-water.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter6/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter6/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter6/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter6/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 6! 🌟",
        "Let's study Combustion and Flames! 🔥🕯️",
        "Oxygen gas is completely essential for burning materials! 🌬️🔥",
        "Flames have three layers: the dark inner zone, luminous middle, non-luminous outer! 🕯️"
      ]
    ),
    new EVSChapter(
      "Chapter 7: Cells & Functions 🧫",
      "assets/images/chapter-body.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter7/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter7/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter7/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter7/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 7! 🌟",
        "Let's study Cells: Structure & Functions! 🧫🔬",
        "The cell is the basic structural and functional unit of life! 🧫",
        "Plant cells have a hard cell wall, while animal cells only have a membrane! 🛡️"
      ]
    ),
    new EVSChapter(
      "Chapter 8: Deforestation Impacts 🪓",
      "assets/images/chapter-earth.svg",
      new EVSVideo("🎬 Animation", "assets/videos/class1/my-body.mp4"),
      new EVSFlipbook("📖 Flipbook", "#"),
      [
        new EVSActivity("📝 MCQ Quiz", "activities/Class 8/Chapter8/mcq.html", "#fdf4ff", "#d946ef", "mcq"),
        new EVSActivity("✔️ True/False", "activities/Class 8/Chapter8/tf.html", "#ecfdf5", "#10b981", "tf"),
        new EVSActivity("🔤 Fill in Blanks", "activities/Class 8/Chapter8/fib.html", "#fff7ed", "#f97316", "fib"),
        new EVSActivity("🔗 Match The Following", "activities/Class 8/Chapter8/mtf.html", "#e0e7ff", "#4f46e5", "mtf")
      ],
      [
        "Welcome to Class 8 - Chapter 8! 🌟",
        "Let's study the severe Impacts of Deforestation! 🪓🏜️🌍",
        "Cutting down trees reduces water evaporation, causing severe droughts! 🏜️",
        "Carbon dioxide increases in air, leading directly to global warming! 🌡️🌍"
      ]
    ),
  ]),

};
;

// 2. Synthesizer Sound Engine (Web Audio API)
// 100% offline, dynamically synthesizes beautiful cartoon clicks and chime melodies!
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Cute high-frequency pop sound (for buttons and hover)
function playPop() {
  try {
    initAudio();
    if (!audioCtx) return;
    
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
    
    osc.start();
    osc.stop(audioCtx.currentTime + 0.09);
  } catch (e) {
    console.warn("Audio Context failed to trigger: ", e);
  }
}

// Bright arpeggiated chime sound (for class switching)
function playChime() {
  try {
    initAudio();
    if (!audioCtx) return;
    
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
    notes.forEach((freq, index) => {
      const time = audioCtx.currentTime + index * 0.08;
      
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, time);
      
      gain.gain.setValueAtTime(0.0, time);
      gain.gain.linearRampToValueAtTime(0.12, time + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.01, time + 0.25);
      
      osc.start(time);
      osc.stop(time + 0.3);
    });
  } catch (e) {
    console.warn("Audio Context failed to trigger: ", e);
  }
}

