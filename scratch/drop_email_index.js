const mongoose = require('mongoose');
require('dotenv').config();

async function fix() {
  try {
    const mongoUrl = process.env.MONGO_URL || 'mongodb://localhost:27017/farmbid_db';
    console.log('Connecting to', mongoUrl);
    await mongoose.connect(mongoUrl);
    console.log('Connected.');
    
    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    const farmersExists = collections.some(c => c.name === 'farmers');
    
    if (farmersExists) {
        console.log('Checking indexes for farmers...');
        try {
            // Drop the problematic email index
            await db.collection('farmers').dropIndex('email_1');
            console.log('Successfully dropped email_1 index.');
        } catch (e) {
            console.log('Could not drop index (might not exist):', e.message);
        }
    }
    
    console.log('Done.');
    process.exit(0);
  } catch (e) {
    console.error('Error:', e);
    process.exit(1);
  }
}

fix();
