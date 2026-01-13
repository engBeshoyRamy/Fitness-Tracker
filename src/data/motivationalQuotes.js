// Motivational quotes for fitness
export const motivationalQuotes = [
  {
    id: 1,
    quote: "The only bad workout is the one that didn't happen.",
    author: "Unknown"
  },
  {
    id: 2,
    quote: "Strength doesn't come from what you can do. It comes from overcoming the things you once thought you couldn't.",
    author: "Rikki Rogers"
  },
  {
    id: 3,
    quote: "The pain you feel today will be the strength you feel tomorrow.",
    author: "Unknown"
  },
  {
    id: 4,
    quote: "Don't wish for it. Work for it.",
    author: "Unknown"
  },
  {
    id: 5,
    quote: "Your body can stand almost anything. It's your mind you have to convince.",
    author: "Unknown"
  },
  {
    id: 6,
    quote: "The harder you work for something, the greater you'll feel when you achieve it.",
    author: "Unknown"
  },
  {
    id: 7,
    quote: "Success isn't always about greatness. It's about consistency.",
    author: "Dwayne Johnson"
  },
  {
    id: 8,
    quote: "Take care of your body. It's the only place you have to live.",
    author: "Jim Rohn"
  },
  {
    id: 9,
    quote: "Exercise is king. Nutrition is queen. Put them together and you've got a kingdom.",
    author: "Jack LaLanne"
  },
  {
    id: 10,
    quote: "Fitness is not about being better than someone else. It's about being better than you used to be.",
    author: "Unknown"
  },
  {
    id: 11,
    quote: "The difference between try and triumph is a little umph.",
    author: "Unknown"
  },
  {
    id: 12,
    quote: "Sweat is fat crying.",
    author: "Unknown"
  },
  {
    id: 13,
    quote: "If it doesn't challenge you, it doesn't change you.",
    author: "Fred DeVito"
  },
  {
    id: 14,
    quote: "You don't have to be extreme, just consistent.",
    author: "Unknown"
  },
  {
    id: 15,
    quote: "A one hour workout is 4% of your day. No excuses.",
    author: "Unknown"
  },
  {
    id: 16,
    quote: "Making excuses burns zero calories per hour.",
    author: "Unknown"
  },
  {
    id: 17,
    quote: "The only person you should try to be better than is the person you were yesterday.",
    author: "Unknown"
  },
  {
    id: 18,
    quote: "Work hard in silence. Let success make the noise.",
    author: "Unknown"
  },
  {
    id: 19,
    quote: "When you feel like quitting, think about why you started.",
    author: "Unknown"
  },
  {
    id: 20,
    quote: "Your limitation—it's only your imagination.",
    author: "Unknown"
  },
  {
    id: 21,
    quote: "Push yourself because no one else is going to do it for you.",
    author: "Unknown"
  },
  {
    id: 22,
    quote: "Great things never come from comfort zones.",
    author: "Unknown"
  },
  {
    id: 23,
    quote: "Dream it. Wish it. Do it.",
    author: "Unknown"
  },
  {
    id: 24,
    quote: "Success doesn't just find you. You have to go out and get it.",
    author: "Unknown"
  },
  {
    id: 25,
    quote: "The key to success is to focus on goals, not obstacles.",
    author: "Unknown"
  },
  {
    id: 26,
    quote: "Do something today that your future self will thank you for.",
    author: "Sean Patrick Flanery"
  },
  {
    id: 27,
    quote: "Little things make big days.",
    author: "Unknown"
  },
  {
    id: 28,
    quote: "It's going to be hard, but hard does not mean impossible.",
    author: "Unknown"
  },
  {
    id: 29,
    quote: "Don't stop when you're tired. Stop when you're done.",
    author: "Unknown"
  },
  {
    id: 30,
    quote: "Wake up with determination. Go to bed with satisfaction.",
    author: "Unknown"
  },
  {
    id: 31,
    quote: "Your health is an investment, not an expense.",
    author: "Unknown"
  },
  {
    id: 32,
    quote: "The body achieves what the mind believes.",
    author: "Unknown"
  },
  {
    id: 33,
    quote: "Strive for progress, not perfection.",
    author: "Unknown"
  },
  {
    id: 34,
    quote: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    id: 35,
    quote: "The gym is not a place. It's a state of mind.",
    author: "Unknown"
  },
  {
    id: 36,
    quote: "Discipline is choosing between what you want now and what you want most.",
    author: "Abraham Lincoln"
  },
  {
    id: 37,
    quote: "Fall in love with taking care of yourself.",
    author: "Unknown"
  },
  {
    id: 38,
    quote: "Motivation is what gets you started. Habit is what keeps you going.",
    author: "Jim Ryun"
  },
  {
    id: 39,
    quote: "You are stronger than you think.",
    author: "Unknown"
  },
  {
    id: 40,
    quote: "Champions aren't made in gyms. Champions are made from something they have deep inside them.",
    author: "Muhammad Ali"
  },
  {
    id: 41,
    quote: "Train insane or remain the same.",
    author: "Unknown"
  },
  {
    id: 42,
    quote: "No pain, no gain. Shut up and train.",
    author: "Unknown"
  },
  {
    id: 43,
    quote: "The real workout starts when you want to stop.",
    author: "Ronnie Coleman"
  },
  {
    id: 44,
    quote: "Excuses don't burn calories.",
    author: "Unknown"
  },
  {
    id: 45,
    quote: "Be stronger than your strongest excuse.",
    author: "Unknown"
  },
  {
    id: 46,
    quote: "Results happen over time, not overnight. Work hard, stay consistent, and be patient.",
    author: "Unknown"
  },
  {
    id: 47,
    quote: "The clock is ticking. Are you becoming the person you want to be?",
    author: "Greg Plitt"
  },
  {
    id: 48,
    quote: "Tough times don't last. Tough people do.",
    author: "Unknown"
  },
  {
    id: 49,
    quote: "You're only one workout away from a good mood.",
    author: "Unknown"
  },
  {
    id: 50,
    quote: "Invest in yourself. It pays the best interest.",
    author: "Benjamin Franklin"
  }
];

// Function to get a random quote
export const getRandomQuote = () => {
  const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
  return motivationalQuotes[randomIndex];
};

// Function to get quote by category
export const getQuotesByCategory = (category) => {
  return motivationalQuotes.filter(quote => quote.category === category);
};

export default motivationalQuotes;