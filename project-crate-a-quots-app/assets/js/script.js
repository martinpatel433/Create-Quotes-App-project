// Quotes Data with updated placeholder images
const quotes = [
    {
        quote: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
        author: "Nelson Mandela",
        imgurl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Mvezo, South Africa"
    },
    {
        quote: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney",
        imgurl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Chicago, Illinois, USA"
    },
    {
        quote: "Your time is limited, so don't waste it living someone else's life.",
        author: "Steve Jobs",
        imgurl: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=500&auto=format&fit=crop&q=60",
        birthPlace: "San Francisco, California, USA"
    },
    {
        quote: "If life were predictable it would cease to be life, and be without flavor.",
        author: "Eleanor Roosevelt",
        imgurl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&auto=format&fit=crop&q=60",
        birthPlace: "New York City, New York, USA"
    },
    {
        quote: "If you look at what you have in life, you'll always have more.",
        author: "Oprah Winfrey",
        imgurl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Kosciusko, Mississippi, USA"
    },
    {
        quote: "Life is what happens when you're busy making other plans.",
        author: "John Lennon",
        imgurl: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Liverpool, England"
    },
    {
        quote: "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
        author: "Mother Teresa",
        imgurl: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Skopje, North Macedonia"
    },
    {
        quote: "When you reach the end of your rope, tie a knot in it and hang on.",
        author: "Franklin D. Roosevelt",
        imgurl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Hyde Park, New York, USA"
    },
    {
        quote: "Always remember that you are absolutely unique. Just like everyone else.",
        author: "Margaret Mead",
        imgurl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Philadelphia, Pennsylvania, USA"
    },
    {
        quote: "Don't judge each day by the harvest you reap but by the seeds that you plant.",
        author: "Robert Louis Stevenson",
        imgurl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Edinburgh, Scotland"
    },
    {
        quote: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt",
        imgurl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=500&auto=format&fit=crop&q=60",
        birthPlace: "New York City, New York, USA"
    },
    {
        quote: "Tell me and I forget. Teach me and I remember. Involve me and I learn.",
        author: "Benjamin Franklin",
        imgurl: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Boston, Massachusetts, USA"
    },
    {
        quote: "The best and most beautiful things in the world cannot be seen or even touched - they must be felt with the heart.",
        author: "Helen Keller",
        imgurl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Tuscumbia, Alabama, USA"
    },
    {
        quote: "It is during our darkest moments that we must focus to see the light.",
        author: "Aristotle",
        imgurl: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Stagira, Greece"
    },
    {
        quote: "Whoever is happy will make others happy too.",
        author: "Anne Frank",
        imgurl: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Frankfurt, Germany"
    },
    {
        quote: "Do not go where the path may lead, go instead where there is no path and leave a trail.",
        author: "Ralph Waldo Emerson",
        imgurl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Boston, Massachusetts, USA"
    },
    {
        quote: "You will face many defeats in life, but never let yourself be defeated.",
        author: "Maya Angelou",
        imgurl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60",
        birthPlace: "St. Louis, Missouri, USA"
    },
    {
        quote: "In the end, it's not the years in your life that count. It's the life in your years.",
        author: "Abraham Lincoln",
        imgurl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Hodgenville, Kentucky, USA"
    },
    {
        quote: "Never let the fear of striking out keep you from playing the game.",
        author: "Babe Ruth",
        imgurl: "https://images.unsplash.com/photo-1544698310-74ea9d1c8258?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Baltimore, Maryland, USA"
    },
    {
        quote: "Life is either a daring adventure or nothing at all.",
        author: "Helen Keller",
        imgurl: "https://images.unsplash.com/photo-1522163182402-834f871fd851?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Tuscumbia, Alabama, USA"
    },
    {
        quote: "Many of life's failures are people who did not realize how close they were to success when they gave up.",
        author: "Thomas A. Edison",
        imgurl: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Milan, Ohio, USA"
    },
    {
        quote: "You have within you right now, everything you need to deal with whatever the world can throw at you.",
        author: "Brian Tracy",
        imgurl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Charlottetown, Canada"
    },
    {
        quote: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt",
        imgurl: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=500&auto=format&fit=crop&q=60",
        birthPlace: "New York City, New York, USA"
    },
    {
        quote: "Act as if what you do makes a difference. It does.",
        author: "William James",
        imgurl: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&auto=format&fit=crop&q=60",
        birthPlace: "New York City, New York, USA"
    },
    {
        quote: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
        author: "Winston Churchill",
        imgurl: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Woodstock, England"
    },
    {
        quote: "You are never too old to set another goal or to dream a new dream.",
        author: "C.S. Lewis",
        imgurl: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Belfast, Ireland"
    },
    {
        quote: "At any given moment you have the power to say: this is not how the story is going to end.",
        author: "Christine Mason Miller",
        imgurl: "https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Unknown"
    },
    {
        quote: "You don't have to be great to start, but you have to start to be great.",
        author: "Zig Ziglar",
        imgurl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Coffee County, Alabama, USA"
    },
    {
        quote: "I have not failed. I've just found 10,000 ways that won't work.",
        author: "Thomas A. Edison",
        imgurl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60",
        birthPlace: "Milan, Ohio, USA"
    },
    {
        quote: "Don't watch the clock; do what it does. Keep going.",
        author: "Sam Levenson",
        imgurl: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=500&auto=format&fit=crop&q=60",
        birthPlace: "New York City, New York, USA"
    }
];

// Target the DOM element where cards will be rendered
const quotesGrid = document.getElementById('quotes-grid');

// Function to render quotes dynamically
function renderQuotes() {
    quotes.forEach(item => {
        // Create the card container
        const card = document.createElement('div');
        card.classList.add('quote-card');

        // Populate card content with template literal strings safely
        card.innerHTML = `
            <img class="card-img" src="${item.imgurl}" alt="${item.author}" loading="lazy">
            <div class="card-content">
                <p class="quote-text">${item.quote}</p>
                <div class="card-meta">
                    <div class="author-name">— ${item.author}</div>
                    <div class="birth-place">📍 ${item.birthPlace}</div>
                </div>
            </div>
        `;

        // Append card to grid container
        quotesGrid.appendChild(card);
    });
}

// Execute the function when the page runs
renderQuotes();