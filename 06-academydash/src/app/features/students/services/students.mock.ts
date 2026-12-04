import type { Student } from '../types';

const AVATAR_COLORS = ['#6D1ED4', '#5815B0', '#9B4DFF', '#7C3AED', '#4F46E5', '#2563EB', '#0891B2', '#059669', '#D97706', '#DC2626'];
const FIRST_NAMES = ['Jessia', 'Jacob', 'Floyd', 'Aarav', 'Liam', 'Noah', 'Olivia', 'Emma', 'Ava', 'Sophia', 'Isabella', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn', 'Abigail', 'Emily', 'Ella', 'Elizabeth', 'Sofia', 'Grace', 'Chloe', 'Victoria', 'Riley', 'Aria', 'Lily', 'Aubrey', 'Zoey', 'Natalie'];
const LAST_NAMES = ['Rose', 'Jones', 'Miles', 'Smith', 'Johnson', 'Williams', 'Brown', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson', 'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez'];
const STREETS = ['Washington Ave', 'Main St', 'Park Ave', 'Oak Dr', 'Maple Ln', 'Cedar Blvd', 'Pine St', 'Elm St', 'Birch Rd', 'Willow Way'];
const CITIES = ['New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'Austin'];

export function generateStudents(n = 47): Student[] {
  const students: Student[] = [];
  const usedRolls = new Set<number>();

  for (let i = 0; i < n; i++) {
    const fn = FIRST_NAMES[Math.floor(Math.random() * FIRST_NAMES.length)];
    const ln = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    let roll: number;
    do {
      roll = 1000 + Math.floor(Math.random() * 9000);
    } while (usedRolls.has(roll));
    usedRolls.add(roll);

    const num = Math.floor(Math.random() * 9999) + 1;
    const street = STREETS[Math.floor(Math.random() * STREETS.length)];
    const city = CITIES[Math.floor(Math.random() * CITIES.length)];
    const cls = Math.floor(Math.random() * 5) + 8;
    const y = 2005 + Math.floor(Math.random() * 8);
    const m = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
    const d = String(Math.floor(Math.random() * 28) + 1).padStart(2, '0');
    const phone = `+1 555-${String(Math.floor(Math.random() * 9000) + 1000).slice(0, 4)}`;
    const daysAgo = Math.floor(Math.random() * 120);

    students.push({
      id: 's' + (i + 1),
      name: `${fn} ${ln}`,
      email: `${fn.toLowerCase()}.${ln.toLowerCase()}@ia.edu`,
      roll,
      address: `${num} ${street}, ${city}`,
      class: String(cls),
      dob: `${y}-${m}-${d}`,
      phone,
      createdAt: new Date(Date.now() - daysAgo * 86400000).toISOString(),
      color: AVATAR_COLORS[i % AVATAR_COLORS.length],
    });
  }

  return students;
}