const books = [
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        description: "A young shepherd travels in search of treasure and discovers the importance of following his dreams.",
        category: "Fiction",
        format: ["Paperback", "E-Book"],
        availableCopies: 8,
        totalCopies: 10,
        rentalFee: 90
    },
    {
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        description: "A young wizard discovers his magical identity and begins his journey at Hogwarts.",
        category: "Fiction",
        format: ["Hardcover", "Paperback"],
        availableCopies: 6,
        totalCopies: 8,
        rentalFee: 170
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A novel exploring wealth, love, ambition and the American Dream.",
        category: "Fiction",
        format: ["Paperback", "E-Book"],
        availableCopies: 5,
        totalCopies: 7,
        rentalFee: 900
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        description: "A practical guide to building good habits and breaking bad ones.",
        category: "Non-Fiction",
        format: ["Hardcover", "Paperback", "E-Book"],
        availableCopies: 10,
        totalCopies: 12,
        rentalFee: 670
    },
    {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        description: "A personal finance book about financial education and wealth building.",
        category: "Non-Fiction",
        format: ["Paperback", "E-Book"],
        availableCopies: 7,
        totalCopies: 9,
        rentalFee: 320
    },
    {
        title: "The Power of Now",
        author: "Eckhart Tolle",
        description: "A guide to mindfulness and living in the present moment.",
        category: "Non-Fiction",
        format: ["Paperback"],
        availableCopies: 4,
        totalCopies: 6,
        rentalFee: 150
    },
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "A guide to writing readable, maintainable and efficient software.",
        category: "Academic",
        format: ["Hardcover", "E-Book"],
        availableCopies: 5,
        totalCopies: 7,
        rentalFee: 140
    },
    {
        title: "JavaScript: The Good Parts",
        author: "Douglas Crockford",
        description: "An introduction to the useful features and concepts of JavaScript.",
        category: "Academic",
        format: ["Paperback", "E-Book"],
        availableCopies: 6,
        totalCopies: 8,
        rentalFee: 110
    },
    {
        title: "The Pragmatic Programmer",
        author: "David Thomas and Andrew Hunt",
        description: "Practical advice and techniques for professional software development.",
        category: "Academic",
        format: ["Hardcover", "Paperback"],
        availableCopies: 3,
        totalCopies: 5,
        rentalFee: 170
    },
    {
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        description: "A comprehensive textbook covering fundamental computer algorithms.",
        category: "Academic",
        format: ["Hardcover"],
        availableCopies: 4,
        totalCopies: 6,
        rentalFee: 100
    },
    {
        title: "Database System Concepts",
        author: "Abraham Silberschatz",
        description: "A textbook covering database architecture, SQL and database management.",
        category: "Academic",
        format: ["Hardcover", "E-Book"],
        availableCopies: 5,
        totalCopies: 7,
        rentalFee: 120
    },
    {
        title: "Learning React",
        author: "Alex Banks and Eve Porcello",
        description: "A practical introduction to building modern user interfaces with React.",
        category: "Academic",
        format: ["Paperback", "E-Book"],
        availableCopies: 7,
        totalCopies: 9,
        rentalFee: 160
    },
    {
        title: "The Adventures of Tintin",
        author: "Hergé",
        description: "A comic adventure following the young reporter Tintin and his dog Snowy.",
        category: "Comics",
        format: ["Hardcover", "Paperback"],
        availableCopies: 8,
        totalCopies: 10,
        rentalFee: 158
    },
    {
        title: "Batman: Year One",
        author: "Frank Miller",
        description: "A graphic novel exploring Batman's early days as a crime fighter.",
        category: "Comics",
        format: ["Paperback", "E-Book"],
        availableCopies: 4,
        totalCopies: 6,
        rentalFee: 230
    },
    {
        title: "Spider-Man: Blue",
        author: "Jeph Loeb",
        description: "A graphic novel exploring Spider-Man's memories and relationships.",
        category: "Comics",
        format: ["Hardcover", "Paperback"],
        availableCopies: 5,
        totalCopies: 7,
        rentalFee: 340
    },
    {
        title: "Maus",
        author: "Art Spiegelman",
        description: "A graphic novel depicting a family's experiences during the Holocaust.",
        category: "Comics",
        format: ["Paperback"],
        availableCopies: 3,
        totalCopies: 5,
        rentalFee: 190
    },
    {
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        description: "A self-development book discussing principles of success and achievement.",
        category: "Non-Fiction",
        format: ["Paperback", "E-Book"],
        availableCopies: 6,
        totalCopies: 8,
        rentalFee: 180
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        description: "A fantasy adventure following Bilbo Baggins on an unexpected journey.",
        category: "Fiction",
        format: ["Hardcover", "Paperback"],
        availableCopies: 9,
        totalCopies: 11,
        rentalFee: 350
    },
    {
        title: "Pride and Prejudice",
        author: "Jane Austen",
        description: "A classic novel exploring love, family, social expectations and relationships.",
        category: "Fiction",
        format: ["Paperback", "E-Book"],
        availableCopies: 5,
        totalCopies: 7,
        rentalFee: 150
    },
    {
        title: "The Lean Startup",
        author: "Eric Ries",
        description: "A guide to developing businesses and products through continuous innovation.",
        category: "Non-Fiction",
        format: ["Hardcover", "E-Book"],
        availableCopies: 4,
        totalCopies: 6,
        rentalFee: 250
    }
];

export default books;