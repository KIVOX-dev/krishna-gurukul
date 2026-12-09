import mongoose from 'mongoose';
import { connectDb } from '../config/db';
import { Course } from '../models';

// Adds the extra courses only. Existing courses are never changed. No users or demo data are created.
const defs = [
  { name: 'Hindi Prachar Sabha Exams', slug: 'hindi-sabha-exam', type: 'hindi', icon: 'hindi', ageGroup: 'School children', duration: 'Exam-wise levels', levels: [], description: 'Coaching for Hindi Prachar Sabha examinations, level by level.' },
  { name: 'Spoken Hindi', slug: 'spoken-hindi', type: 'spoken-hindi', icon: 'hindi', ageGroup: 'Children and adults', duration: 'Ongoing', levels: [], description: 'Learn to speak Hindi confidently in everyday situations.' },
  { name: 'Bharatanatyam', slug: 'bharatanatyam', type: 'dance', icon: 'dance', ageGroup: '5 years & above', duration: 'Ongoing', levels: [], description: 'Classical Bharatanatyam training: adavus, mudras, expression and rhythm.' },
  { name: 'Yoga', slug: 'yoga', type: 'yoga', icon: 'yoga', ageGroup: 'All ages', duration: 'Ongoing', levels: [], description: 'Yoga for flexibility, focus and calm.' },
  { name: 'Chess', slug: 'chess', type: 'chess', icon: 'chess', ageGroup: '6 years & above', duration: 'Ongoing', levels: [], description: 'Chess from first moves to tactics, building strategy and patience.' },
  { name: 'Drawing', slug: 'drawing', type: 'drawing', icon: 'drawing', ageGroup: 'All ages', duration: 'Ongoing', levels: [], description: 'Drawing and colour classes that grow creativity and observation.' },
];
(async () => {
  await connectDb();
  for (const c of defs) { const r = await Course.updateOne({ slug: c.slug }, { $setOnInsert: c }, { upsert: true }); console.log(c.slug, r.upsertedCount ? 'added' : 'already there'); }
  await mongoose.disconnect(); process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
