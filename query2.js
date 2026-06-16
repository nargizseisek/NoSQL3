// query2.js - Movies where Faye Dunaway is in the cast
import { MongoClient } from 'mongodb';
import { writeFileSync } from 'node:fs';
const client = new MongoClient('mongodb://localhost:27017');
const col = client.db('sample_mflix').collection('movies');
const result = await col.find({ cast: "Faye Dunaway" }).toArray();
console.log(`Found ${result.length} movies`);
writeFileSync('data/data2.json', JSON.stringify(result, null, 2));
await client.close();
