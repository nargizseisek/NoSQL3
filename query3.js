// query3.js - Movies released in 1962 or 2016
import { MongoClient } from 'mongodb';
import { writeFileSync } from 'node:fs';
const client = new MongoClient('mongodb://localhost:27017');
const col = client.db('sample_mflix').collection('movies');
const result = await col.find({ year: { $in: [1962, 2016] } }).toArray();
console.log(`Found ${result.length} movies`);
writeFileSync('data/data3.json', JSON.stringify(result, null, 2));
await client.close();
