// query6.js - Movies that have 5 or more comments
import { MongoClient } from 'mongodb';
import { writeFileSync } from 'node:fs';
const client = new MongoClient('mongodb://localhost:27017');
const col = client.db('sample_mflix').collection('movies');
const result = await col.find({ num_mflix_comments: { $gte: 5 } }).toArray();
console.log(`Found ${result.length} movies`);
writeFileSync('data/data6.json', JSON.stringify(result, null, 2));
await client.close();
