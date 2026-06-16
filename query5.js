// query5.js - Movies that are both Western and Comedy
import { MongoClient } from 'mongodb';
import { writeFileSync } from 'node:fs';
const client = new MongoClient('mongodb://localhost:27017');
const col = client.db('sample_mflix').collection('movies');
const result = await col.find({ genres: { $all: ["Western", "Comedy"] } }).toArray();
console.log(`Found ${result.length} movies`);
writeFileSync('data/data5.json', JSON.stringify(result, null, 2));
await client.close();
