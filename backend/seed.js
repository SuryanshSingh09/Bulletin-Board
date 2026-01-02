const mongoose = require('mongoose');
const Post = require('./models/Post');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/bulletin-board';

const samplePosts = [
  {
    title: "Exploring Open Source Contribution as a Student",
    content: "Many B.Tech CSE students are starting to explore open source contribution to improve their coding skills and gain real-world experience. Platforms like GitHub provide access to real projects where students can learn version control, collaboration, and industry coding standards. Even small contributions such as documentation updates or bug fixes can help build a strong technical profile.",
    author: {
      username: "alex_johnson"
    },
    category: "General",
    views: 0,
    likes: 3,
    comments: 0,
    createdAt: new Date('2025-11-24')
  },
  {
    title: "Importance of Data Structures in Software Development",
    content: "Data structures form the foundation of efficient software development. Concepts like arrays, linked lists, stacks, queues, trees, and graphs are widely used in real-world applications. For CSE students, mastering data structures helps improve problem-solving skills and prepares them for technical interviews and competitive programming.",
    author: {
      username: "alex_johnson"
    },
    category: "General",
    views: 0,
    likes: 3,
    comments: 0,
    createdAt: new Date('2025-11-26')
  },
  {
    title: "Growing Demand for AI and Machine Learning Skills",
    content: "Recent industry trends show an increased demand for skills in Artificial Intelligence and Machine Learning. Companies are focusing on data-driven solutions, automation, and predictive analytics. For CSE students, learning Python, data analysis, and machine learning fundamentals can provide better career opportunities in upcoming tech roles.",
    author: {
      username: "jane_smith"
    },
    category: "News",
    views: 0,
    likes: 9,
    comments: 0,
    createdAt: new Date('2025-11-20')
  },
  {
    title: "Software Industry Adopting DevOps Practices Rapidly",
    content: "Many software companies are shifting towards DevOps practices to improve development speed and reliability. Continuous Integration and Continuous Deployment pipelines are becoming standard in software projects. CSE students learning tools like Git, Docker, and basic automation concepts will have an advantage in industry roles.",
    author: {
      username: "jane_smith"
    },
    category: "News",
    views: 0,
    likes: 7,
    comments: 0,
    createdAt: new Date('2025-12-2')
  },
  {
    title: "Internship Preparation Sessions for CSE Students",
    content: "A series of technical preparation sessions will be conducted for students aiming for software development internships. Topics include data structures, algorithms, system design basics, and coding interview strategies. Students are encouraged to revise core computer science subjects alongside hands-on coding practice.",
    author: {
      username: "john_doe"
    },
    category: "Announcements",
    views: 0,
    likes: 10,
    comments: 0,
    createdAt: new Date('2025-11-27')
  },
  {
    title: "Which Programming Language Is Best to Focus on in Second Year?",
    content: "I'm new to the MERN stack and wondering about the best practices for setting up MongoDB. Should I use MongoDB Atlas or a local installation? What about connection pooling and error handling? Any tips for a beginner would be greatly appreciated!",
    author: {
      username: "jane_smith"
    },
    category: "Questions",
    views: 0,
    likes: 3,
    comments: 0,
    createdAt: new Date('2025-11-02')
  },
  {
    title: "How to Balance Core Subjects and Skill Development?",
    content: "With multiple core subjects like Operating Systems, DBMS, and Computer Networks, it becomes challenging to focus on skill development simultaneously. How do students manage time between academic studies and learning practical skills such as web development or competitive programming?",
    author: {
      username: "jane_smith"
    },
    category: "Questions",
    views: 0,
    likes: 3,
    comments: 0,
    createdAt: new Date('2025-12-08')
  },
  {
    title: "Upcoming Workshop on Full Stack Web Development",
    content: "The Computer Science department is organizing a technical workshop focused on Full Stack Web Development. The session will cover frontend technologies, backend APIs, and basic database integration. This event is useful for students interested in building complete web applications and understanding how different technologies work together.",
    author: {
      username: "john_doe"
    },
    category: "Events",
    views: 0,
    likes: 5,
    comments: 0,
    createdAt: new Date('2025-12-01')
  },
  {
    title: "Coding Contest on Competitive Programming Fundamentals",
    content: "A college-level coding contest is being planned to test students’ understanding of algorithms and problem-solving techniques. The contest will include questions on arrays, recursion, sorting, and basic dynamic programming. Participating in such contests helps students improve coding speed and logical thinking.",
    author: {
      username: "john_doe"
    },
    category: "Events",
    views: 0,
    likes: 5,
    comments: 0,
    createdAt: new Date('2025-12-01')
  },
  {
    title: "New Learning Resources Added for Cloud Computing",
    content: "The department has added new learning materials related to Cloud Computing and DevOps. These resources cover topics such as virtualization, cloud service models, and containerization basics. Students interested in modern infrastructure and deployment technologies are encouraged to explore these materials.",
    author: {
      username: "john_doe"
    },
    category: "Announcements",
    views: 0,
    likes: 8,
    comments: 0,
    createdAt: new Date('2025-12-10')
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing posts
    await Post.deleteMany({});
    console.log('Cleared existing posts');

    // Insert sample posts
    await Post.insertMany(samplePosts);
    console.log('Sample posts inserted successfully');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();

