const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Cleanup legacy index that can cause false duplicate errors for members.
    try {
      const members = mongoose.connection.db.collection('members');
      const indexes = await members.indexes();
      const hasLegacyIndex = indexes.some((idx) => idx.name === 'Membername_1');

      if (hasLegacyIndex) {
        await members.dropIndex('Membername_1');
        console.log('Removed legacy index: Membername_1');
      }
    } catch (indexError) {
      // Ignore when collection/index does not exist yet.
    }

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;