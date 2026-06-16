// query1.js - Comedies with a tomatoes viewer rating below 4.1
import { MongoClient } from 'mongodb';
import { writeFileSync } from 'node:fs';
const client = new MongoClient('mongodb://localhost:27017');
const col = client.db('sample_mflix').collection('movies');
const result = await col.find({
  genres: "Comedy",
  "tomatoes.viewer.rating": { $lt: 4.1 }
}).toArray();
console.log(`Found ${result.length} movies`);
writeFileSync('data/data1.json', JSON.stringify(result, null, 2));
await client.close();
