/* Seed script for QuickBus Express */
const { MongoClient } = require('mongodb');

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/redbus-web-lite';

const cities = [
  'Bangalore',
  'Hyderabad',
  'Chennai',
  'Mumbai',
  'Pune',
  'Delhi',
  'Jaipur',
  'Ahmedabad',
  'Kolkata',
  'Lucknow',
  'Chandigarh',
  'Kochi',
  'Trivandrum',
  'Goa',
  'Indore',
  'Bhopal',
  'Nagpur',
  'Surat',
  'Patna',
  'Vizag'
];

const makeSeats = (count, prefix, deck, baseFare) =>
  Array.from({ length: count }, (_, i) => ({
    number: `${prefix}${i + 1}`,
    deck,
    available: true,
    fare: baseFare
  }));

const typeOptions = ['AC', 'Sleeper', 'Seater', 'Non-AC'];

const buildBus = (from, to, variant, globalIdx) => {
  const type = typeOptions[(variant + globalIdx) % typeOptions.length];
  const baseFare = 700 + ((variant + globalIdx) % 6) * 120;
  const upperFare = baseFare + 150;
  const depHour = 6 + ((variant + globalIdx) % 18); // between 06:00 and 23:00
  const arrHour = (depHour + 6 + ((variant + globalIdx) % 4)) % 24;
  const durationHours = 6 + ((variant + globalIdx) % 4);
  const durationMins = 15 * ((variant + globalIdx) % 3);

  const lowerCount = type === 'Seater' ? 32 : 24;
  const upperCount = type === 'Sleeper' || type === 'AC' ? 16 : 0;

  return {
    name: `${from.slice(0, 3).toUpperCase()}-${to.slice(0, 3).toUpperCase()} ${['Express', 'Rapid', 'Comfort'][variant % 3]}`,
    type,
    from,
    to,
    departureTime: `${depHour.toString().padStart(2, '0')}:${(variant * 15) % 60}`
      .padEnd(5, '0'),
    arrivalTime: `${arrHour.toString().padStart(2, '0')}:${((variant + 1) * 10) % 60}`
      .padEnd(5, '0'),
    duration: `${durationHours}h ${durationMins}m`,
    price: baseFare,
    rating: 4 + ((variant + globalIdx) % 10) / 10,
    lowerDeck: makeSeats(lowerCount, 'L', 'lower', baseFare),
    upperDeck: upperCount ? makeSeats(upperCount, 'U', 'upper', upperFare) : []
  };
};

const buses = [];
let globalIdx = 0;
cities.forEach((from) => {
  cities.forEach((to) => {
    if (from === to) return;
    for (let variant = 0; variant < 3; variant += 1) {
      buses.push(buildBus(from, to, variant, globalIdx));
      globalIdx += 1;
    }
  });
});

async function seed() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    const db = client.db();
    const col = db.collection('buses');
    await col.deleteMany({});
    const res = await col.insertMany(buses);
    console.log(`Seeded ${res.insertedCount} buses into ${db.databaseName}`);
    console.log('Routes covered:', `${cities.length * (cities.length - 1)} (3 buses each)`);
    console.log('Cities available:', cities.join(', '));
  } catch (err) {
    console.error('Failed to seed data', err);
    process.exitCode = 1;
  } finally {
    await client.close();
  }
}

seed();
