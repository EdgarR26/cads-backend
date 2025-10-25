import * as dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';

async function run() {
  await mongoose.connect(process.env.MONGODB_URI || '');
  const db = mongoose.connection;

  const Type = db.model('Type', new mongoose.Schema({ nombre: String }, { timestamps: true }));
  const City = db.model('City', new mongoose.Schema({ nombre: String }, { timestamps: true }));

  const types = ['Fuego','Agua','Aire','Tierra','Oscuridad','Luz'];
  const cities = ['Aldea Solar','Puerto Azul','Montaña Viento','Bosque Ancestral'];

  for (const t of types) {
    const exists = await Type.findOne({ nombre: t });
    if (!exists) await Type.create({ nombre: t });
  }
  for (const c of cities) {
    const exists = await City.findOne({ nombre: c });
    if (!exists) await City.create({ nombre: c });
  }

  console.log('Seed completado');
  process.exit(0);
}

run().catch(err => { console.error(err); process.exit(1); });
