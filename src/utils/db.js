const mongoose = require('mongoose');

async function connectMongo() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/my_secure_api';
  // Options par défaut sûrs pour Mongoose 8
  await mongoose.connect(uri, { autoIndex: true });
}

module.exports = { connectMongo };


