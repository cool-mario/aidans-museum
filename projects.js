// Classic script so this one catalog works on GitHub Pages and when opened from disk.
const projects = [
  {
    "id": "snowbound",
    "title": "Snowbound",
    "subtitle": "make 1 million snowballs! ⛄️❄️",
    "url": "./projects/snowbound/index.html",
    "thumbnail": "./assets/thumbnails/snowbound.svg",
    "preview": "./assets/previews/snowbound.svg",
    "description": "Drag through fresh snow to roll snowballs, stack a snowman, and change the snowfall.",
    "style": "winter"
  },
  {
    "id": "class-schedule",
    "title": "Class Schedule",
    "subtitle": "Consolidate all your class information into one schedule",
    "url": "./projects/semester-planner/index.html",
    "thumbnail": "./assets/thumbnails/class-schedule.svg",
    "preview": "./assets/previews/class-schedule.svg",
    "description": "Build a color-coded weekly timetable with class times, rooms, and notes, then export it as an image.",
    "style": "planner"
  },
  {
    "id": "covert",
    "title": "Covert",
    "subtitle": "Photo steganography!",
    "url": "./projects/photo-steganography/index.html",
    "thumbnail": "./assets/thumbnails/covert.svg",
    "preview": "./assets/previews/covert.svg",
    "description": "Hide a message inside the pixels of a photo or reveal one.",
    "style": "covert"
  },
  {
    "id": "rsvp-reader",
    "title": "RSVP Reader",
    "subtitle": "Read your text faster!",
    "url": "./projects/rsvp-reader/index.html",
    "thumbnail": "./assets/thumbnails/rsvp-reader.svg",
    "preview": "./assets/previews/rsvp-reader.svg",
    "description": "Read text one word at a time at your own pace.",
    "style": "reader"
  },
  {
    "id": "what-your-browser-knows",
    "title": "What Your Browser Knows",
    "subtitle": "It knows a lot.",
    "url": "./projects/what-your-browser-knows/index.html",
    "thumbnail": "./assets/thumbnails/what-your-browser-knows.svg",
    "preview": "./assets/previews/what-your-browser-knows.svg",
    "description": "Explore what websites can learn about your device and browser.",
    "style": "signal"
  },
  {
    "id": "force-graph-editor",
    "title": "Force Graph Editor",
    "subtitle": "Make a mind map that wiggles!",
    "url": "./projects/force-graph-editor/index.html",
    "thumbnail": "./assets/thumbnails/force-graph-editor.svg",
    "preview": "./assets/previews/force-graph-editor.svg",
    "description": "Connect ideas in a moving graph, adjust the forces between nodes, and save your map as a file.",
    "style": "graph"
  },
  {
    "id": "page-gauge",
    "title": "Page Gauge",
    "subtitle": "how many pages is 4500 characters?",
    "url": "./projects/page-gauge/index.html",
    "thumbnail": "./assets/thumbnails/page-gauge.svg",
    "preview": "./assets/previews/page-gauge.svg",
    "description": "Estimate how many pages a word or character count fills and compare different document formats.",
    "style": "gauge"
  },
  {
    "id": "canvas-link-cleaner",
    "title": "Canvas Link Cleaner",
    "subtitle": "Removes \"Links to an external site.\" from Canvas pastes",
    "url": "./projects/canvas-link-cleaner/index.html",
    "thumbnail": "./assets/thumbnails/canvas-link-cleaner.svg",
    "preview": "./assets/previews/canvas-link-cleaner.svg",
    "description": "Remove repeated external-site notices from Canvas study lists while keeping links and numbering.",
    "style": "archivist"
  },
  {
    "id": "cue-card-maker",
    "title": "Cue Card Maker",
    "subtitle": "Don't memorize your interview responses word for word.",
    "url": "./projects/cue-card-maker/index.html",
    "thumbnail": "./assets/thumbnails/cue-card-maker.svg",
    "preview": "./assets/previews/cue-card-maker.svg",
    "description": "Turn bold phrases in your script into a stack of practice cards.",
    "style": "cues"
  },
  {
    "id": "rich-text-markdown",
    "title": "Rich Text to Markdown",
    "subtitle": "It works the other way too. ⇄",
    "url": "./projects/rich-text-markdown-convert/index.html",
    "thumbnail": "./assets/thumbnails/rich-text-markdown.svg",
    "preview": "./assets/previews/rich-text-markdown.svg",
    "description": "Convert formatted text to Markdown or type Markdown to see the formatted result side by side.",
    "style": "markdown"
  },
  {
    "id": "date-calculator",
    "title": "Date Calculator",
    "subtitle": "Find the difference between 2 dates, but in a fancy way",
    "url": "./projects/date-calculator/index.html",
    "thumbnail": "./assets/thumbnails/date-calculator.svg",
    "preview": "./assets/previews/date-calculator.svg",
    "description": "Choose two dates to see the interval in weeks, days, hours, and minutes.",
    "style": "interval"
  },
  {
    "id": "photo-studio",
    "title": "Photo Studio",
    "subtitle": "Quickly make edits to your photo",
    "url": "./projects/photostudio/index.html",
    "thumbnail": "./assets/thumbnails/photo-studio.svg",
    "preview": "./assets/previews/photo-studio.svg",
    "description": "Adjust light and color, try filters, and compare a photo with the original before downloading your edit.",
    "style": "studio"
  },
  {
    "id": "cloth-physics",
    "title": "Cloth & Net",
    "subtitle": "Glitchy cloth and jello simulations!",
    "url": "./projects/cloth-physics/index.html",
    "thumbnail": "./assets/thumbnails/cloth-physics.svg",
    "preview": "./assets/previews/cloth-physics.svg",
    "description": "Grab, stretch, and tear a simulated piece of fabric.",
    "style": "cloth"
  },
  {
    "id": "amino-acid-trainer",
    "title": "Amino Acid Trainer",
    "subtitle": "memorize the amino acids and forget them all after the exam",
    "url": "./projects/amino-acid-trainer/index.html",
    "thumbnail": "./assets/thumbnails/amino-acid-trainer.svg",
    "preview": "./assets/previews/amino-acid-trainer.svg",
    "description": "Practice matching amino acid names, structures, codes and classes with quizzes and flashcards that repeat missed questions.",
    "style": "amino"
  },
  {
    "id": "matrix-digital-rain",
    "title": "Matrix Digital Rain",
    "subtitle": "Let me cook i'm about to crack RSA encryption!! 🤓",
    "url": "./projects/matrix-digital-rain/index.html",
    "thumbnail": "./assets/thumbnails/matrix-digital-rain.svg",
    "preview": "./assets/previews/matrix-digital-rain.svg",
    "description": "Watch colorful columns of characters fall and change their color, speed and density.",
    "style": "rain"
  }
];
