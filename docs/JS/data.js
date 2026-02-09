"use strict";

/**
 * Shared book dataset used by Explorer + Recommender.
 * NOTE: cover paths are written for pages inside /codes/html/
 * (so images live in /assets/images/covers/)
 */
const BOOKS = [
  {
    id: "hobbit",
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    pages: 310,
    cover: "assets/images/covers/hobbit.jpg",
    synopsis: "Bilbo Baggins is swept into an unexpected adventure with dwarves, trolls, riddles, and a dragon.",
    prequels: [],
    sequels: ["The Fellowship of the Ring", "The Two Towers", "The Return of the King"],
    ratings: [
      { source: "Readers", rating: "4.7/5", review: "A warm and timeless adventure." },
      { source: "Critics", rating: "4.5/5", review: "Classic fantasy with rich world-building." },
      { source: "Book Club", rating: "4.6/5", review: "A fun and cozy group read." }
    ]
  },
  {
    id: "fellowship",
    title: "The Fellowship of the Ring",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    pages: 423,
    cover: "assets/images/covers/fellowship-of-the-ring.jpg",
    synopsis: "Frodo begins a perilous journey to destroy the One Ring, joined by the Fellowship.",
    prequels: ["The Hobbit"],
    sequels: ["The Two Towers", "The Return of the King"],
    ratings: [
      { source: "Readers", rating: "4.7/5", review: "An epic start to a legendary trilogy." },
      { source: "Critics", rating: "4.6/5", review: "Rich mythology and unforgettable characters." },
      { source: "Book Club", rating: "4.5/5", review: "Great discussion on themes and world-building." }
    ]
  },
  {
    id: "two_towers",
    title: "The Two Towers",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    pages: 352,
    cover: "assets/images/covers/the-two-towers.jpg",
    synopsis: "The Fellowship is split, and the war for Middle-earth grows as paths diverge.",
    prequels: ["The Fellowship of the Ring"],
    sequels: ["The Return of the King"],
    ratings: [
      { source: "Readers", rating: "4.6/5", review: "Intense, adventurous, and emotional." },
      { source: "Critics", rating: "4.5/5", review: "A powerful middle chapter with momentum." },
      { source: "Book Club", rating: "4.4/5", review: "So many iconic moments to talk about." }
    ]
  },
  {
    id: "return_king",
    title: "The Return of the King",
    author: "J.R.R. Tolkien",
    genre: "Fantasy",
    pages: 416,
    cover: "assets/images/covers/return-of-the-king.jpg",
    synopsis: "The final battle for Middle-earth decides the fate of the Ring and the world.",
    prequels: ["The Fellowship of the Ring", "The Two Towers"],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.7/5", review: "A satisfying and unforgettable finale." },
      { source: "Critics", rating: "4.6/5", review: "Epic scale with strong emotional payoff." },
      { source: "Book Club", rating: "4.5/5", review: "A great ending for group discussions." }
    ]
  },
  {
    id: "nineteen84",
    title: "1984",
    author: "George Orwell",
    genre: "Dystopian",
    pages: 328,
    cover: "assets/images/covers/1984.jpg",
    synopsis: "A chilling look at surveillance, propaganda, and resistance in a tightly controlled society.",
    prequels: [],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.6/5", review: "Still feels shockingly relevant." },
      { source: "Critics", rating: "4.7/5", review: "A landmark of political fiction." },
      { source: "Teachers", rating: "4.4/5", review: "Powerful themes and discussion value." }
    ]
  },
  {
    id: "pride",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    genre: "Classic",
    pages: 279,
    cover: "assets/images/covers/pride.jpg",
    synopsis: "Elizabeth Bennet navigates manners, misunderstandings, and love in Regency-era England.",
    prequels: [],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.5/5", review: "Witty and charming." },
      { source: "Critics", rating: "4.6/5", review: "Sharp social commentary." },
      { source: "Book Club", rating: "4.4/5", review: "Great characters and dialogue." }
    ]
  },
  {
    id: "sherlock",
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    genre: "Mystery",
    pages: 307,
    cover: "assets/images/covers/sherlock-holmes.jpg",
    synopsis: "A collection of classic cases featuring Sherlock Holmes and Dr. Watson.",
    prequels: [],
    sequels: ["The Memoirs of Sherlock Holmes"],
    ratings: [
      { source: "Readers", rating: "4.4/5", review: "Clever mysteries and iconic detective." },
      { source: "Critics", rating: "4.3/5", review: "A foundation of modern detective fiction." },
      { source: "Book Club", rating: "4.2/5", review: "Short stories make it easy to read." }
    ]
  },
  {
    id: "dune",
    title: "Dune",
    author: "Frank Herbert",
    genre: "Sci-Fi",
    pages: 604,
    cover: "assets/images/covers/dune.jpg",
    synopsis: "Politics, prophecy, and survival collide on the desert planet Arrakis.",
    prequels: [],
    sequels: ["Dune Messiah", "Children of Dune"],
    ratings: [
      { source: "Readers", rating: "4.5/5", review: "Epic and immersive." },
      { source: "Critics", rating: "4.6/5", review: "Sci-fi masterpiece with deep themes." },
      { source: "Book Club", rating: "4.3/5", review: "Dense, but rewarding." }
    ]
  },
  {
    id: "alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    genre: "Fiction",
    pages: 208,
    cover: "assets/images/covers/the-alchemist.jpg",
    synopsis: "A shepherd follows his dream and learns about destiny, courage, and meaning.",
    prequels: [],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.2/5", review: "Simple and uplifting." },
      { source: "Critics", rating: "3.9/5", review: "A modern fable style." },
      { source: "Book Club", rating: "4.0/5", review: "Quick read with discussion topics." }
    ]
  },
  {
    id: "dracula",
    title: "Dracula",
    author: "Bram Stoker",
    genre: "Horror",
    pages: 418,
    cover: "assets/images/covers/dracula.jpg",
    synopsis: "A gothic tale of terror as Dracula’s shadow spreads across Victorian England.",
    prequels: [],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.2/5", review: "Classic gothic atmosphere and suspense." },
      { source: "Critics", rating: "4.3/5", review: "A defining novel of vampire fiction." },
      { source: "Book Club", rating: "4.1/5", review: "Great for discussion and themes." }
    ]
  },
  {
    id: "frankenstein",
    title: "Frankenstein",
    author: "Mary Shelley",
    genre: "Horror",
    pages: 280,
    cover: "assets/images/covers/frankenstein.jpg",
    synopsis: "A scientist’s ambition creates a tragic monster and raises questions about responsibility.",
    prequels: [],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.3/5", review: "Thought-provoking and emotional." },
      { source: "Critics", rating: "4.4/5", review: "A foundational science-gothic novel." },
      { source: "Book Club", rating: "4.2/5", review: "Perfect for ethics and debate." }
    ]
  },
  {
    id: "time_machine",
    title: "The Time Machine",
    author: "H.G. Wells",
    genre: "Sci-Fi",
    pages: 118,
    cover: "assets/images/covers/the-time-machine.jpg",
    synopsis: "A Victorian inventor travels far into the future and discovers a strange world.",
    prequels: [],
    sequels: [],
    ratings: [
      { source: "Readers", rating: "4.1/5", review: "Short, imaginative, and fast-paced." },
      { source: "Critics", rating: "4.2/5", review: "A pioneering sci-fi concept story." },
      { source: "Book Club", rating: "4.0/5", review: "Quick read with big ideas." }
    ]
  }
];
