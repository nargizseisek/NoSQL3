// query4.js - Movies that have won at least one award
import { MongoClient } from 'mongodb';
import { writeFileSync } from 'node:fs';
const client = new MongoClient('mongodb://localhost:27017');
const col = client.db('sample_mflix').collection('movies');
const result = await col.find({ "awards.wins": { $gte: 1 } }).toArray();
console.log(`Found ${result.length} movies`);
writeFileSync('data/data4.json', JSON.stringify(result, null, 2));
await client.close();
