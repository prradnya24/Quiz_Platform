require('dotenv').config();
const mongoose = require('mongoose');
const Quiz = require('./models/Quiz');

async function connectDb() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI not set in .env');
    process.exit(1);
  }
  await mongoose.connect(uri);
}

async function seed() {
  try {
    await connectDb();
    const count = await Quiz.countDocuments();
    if (count > 0) {
      console.log('Quizzes already exist in DB — skipping seed.');
      process.exit(0);
    }

    const samples = [
      {
        title: 'JavaScript Basics',
        description: 'Test your JS fundamentals',
        passingMarks: 50,
        questions: [
          {
            question: 'Which company developed React?',
            options: ['Google', 'Facebook', 'Microsoft', 'Twitter'],
            correctAnswer: 'Facebook'
          },
          {
            question: 'Which keyword declares a constant in JS?',
            options: ['var', 'let', 'const', 'static'],
            correctAnswer: 'const'
          }
        ]
      },
      {
        title: 'HTML & CSS',
        description: 'Basic markup and styling',
        passingMarks: 40,
        questions: [
          {
            question: 'Which tag is used for paragraph?',
            options: ['<div>', '<span>', '<p>', '<a>'],
            correctAnswer: '<p>'
          },
          {
            question: 'Which CSS property changes text color?',
            options: ['background', 'color', 'font', 'text'],
            correctAnswer: 'color'
          }
        ]
      }
    ];

    await Quiz.insertMany(samples);
    console.log('Seeded sample quizzes');
    process.exit(0);
  } catch (err) {
    console.error('Seed error', err);
    process.exit(1);
  }
}

seed();
