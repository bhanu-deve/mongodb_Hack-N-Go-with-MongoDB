const mongoose = require('mongoose');

function connect() {
  const uri = process.env.MONGO_URI || 'mongodb://mongo:27017/migrationdb';
  return mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
}

module.exports = { connect };
