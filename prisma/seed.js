const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Clean existing data
  try {
    await prisma.meal.deleteMany({});
    await prisma.activity.deleteMany({});
    await prisma.waterLog.deleteMany({});
    await prisma.weightLog.deleteMany({});
    await prisma.user.deleteMany({});
  } catch (e) {
    console.log('No existing collections or connection issue. Continuing...');
  }

  // Create default user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'alex@example.com',
      password: hashedPassword,
      name: 'Alex Smith',
      avatar: 'avatar_male_1',
      targetCalories: 2000,
      targetWater: 3.0,
      currentWeight: 72.5,
    },
  });

  console.log(`Created user: ${user.name} (${user.email})`);

  // Seed meals for today
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const meals = [
    {
      name: 'Oatmeal with Berries',
      category: 'Breakfast',
      calories: 320,
      protein: 12,
      carbs: 55,
      fats: 6,
      timestamp: new Date(today.getTime() + 8 * 60 * 60 * 1000), // 8:00 AM
    },
    {
      name: 'Grilled Chicken Salad',
      category: 'Lunch',
      calories: 450,
      protein: 38,
      carbs: 15,
      fats: 14,
      timestamp: new Date(today.getTime() + 13 * 60 * 60 * 1000), // 1:00 PM
    },
    {
      name: 'Greek Yogurt',
      category: 'Snack',
      calories: 150,
      protein: 15,
      carbs: 8,
      fats: 4,
      timestamp: new Date(today.getTime() + 16 * 60 * 60 * 1000), // 4:00 PM
    },
    {
      name: 'Salmon with Veggies',
      category: 'Dinner',
      calories: 500,
      protein: 40,
      carbs: 12,
      fats: 22,
      timestamp: new Date(today.getTime() + 19.5 * 60 * 60 * 1000), // 7:30 PM
    },
  ];

  for (const meal of meals) {
    await prisma.meal.create({
      data: {
        ...meal,
        userId: user.id,
      },
    });
  }

  // Seed activities for today
  const activities = [
    {
      name: 'Running',
      duration: 30,
      caloriesBurned: 320,
      timestamp: new Date(today.getTime() + 6.5 * 60 * 60 * 1000), // 6:30 AM
    },
    {
      name: 'Cycling',
      duration: 45,
      caloriesBurned: 180,
      timestamp: new Date(today.getTime() + 12 * 60 * 60 * 1000), // 12:00 PM
    },
    {
      name: 'Yoga',
      duration: 60,
      caloriesBurned: 150,
      timestamp: new Date(today.getTime() + 18 * 60 * 60 * 1000), // 6:00 PM
    },
    {
      name: 'Walking',
      duration: 30,
      caloriesBurned: 75,
      timestamp: new Date(today.getTime() + 20 * 60 * 60 * 1000), // 8:00 PM
    },
  ];

  for (const activity of activities) {
    await prisma.activity.create({
      data: {
        ...activity,
        userId: user.id,
      },
    });
  }

  // Seed water logs
  const waterLogs = [
    { amount: 0.5, timestamp: new Date(today.getTime() + 7 * 60 * 60 * 1000) },
    { amount: 0.5, timestamp: new Date(today.getTime() + 10 * 60 * 60 * 1000) },
    { amount: 0.5, timestamp: new Date(today.getTime() + 13.5 * 60 * 60 * 1000) },
    { amount: 0.8, timestamp: new Date(today.getTime() + 17 * 60 * 60 * 1000) },
  ];

  for (const log of waterLogs) {
    await prisma.waterLog.create({
      data: {
        ...log,
        userId: user.id,
      },
    });
  }

  // Seed weight logs for the past 30 days
  const weightLogs = [];
  const startWeight = 74.0;
  const targetWeight = 72.5;

  for (let i = 30; i >= 0; i--) {
    const logDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    const progress = (30 - i) / 30;
    const baseWeight = startWeight - (startWeight - targetWeight) * progress;
    const randomVariation = (Math.random() - 0.5) * 0.3;
    weightLogs.push({
      weight: parseFloat((baseWeight + randomVariation).toFixed(1)),
      timestamp: logDate,
    });
  }

  for (const log of weightLogs) {
    await prisma.weightLog.create({
      data: {
        ...log,
        userId: user.id,
      },
    });
  }

  // Seed meal data for the past 7 days to populate the Calories Overview chart
  for (let i = 7; i > 0; i--) {
    const pastDate = new Date(today.getTime() - i * 24 * 60 * 60 * 1000);
    
    const randomMeals = [
      { name: 'Oatmeal', category: 'Breakfast', calories: 350, protein: 10, carbs: 60, fats: 5 },
      { name: 'Chicken Wrap', category: 'Lunch', calories: 500, protein: 30, carbs: 40, fats: 12 },
      { name: 'Protein Shake', category: 'Snack', calories: 200, protein: 25, carbs: 10, fats: 3 },
      { name: 'Pasta with Beef', category: 'Dinner', calories: 600, protein: 35, carbs: 70, fats: 15 },
    ];

    for (const rm of randomMeals) {
      const scale = 0.9 + Math.random() * 0.2;
      await prisma.meal.create({
        data: {
          name: rm.name,
          category: rm.category,
          calories: Math.round(rm.calories * scale),
          protein: parseFloat((rm.protein * scale).toFixed(1)),
          carbs: parseFloat((rm.carbs * scale).toFixed(1)),
          fats: parseFloat((rm.fats * scale).toFixed(1)),
          timestamp: new Date(pastDate.getTime() + Math.random() * 12 * 60 * 60 * 1000 + 8 * 60 * 60 * 1000),
          userId: user.id,
        },
      });
    }

    const randomActivities = [
      { name: 'Jogging', duration: 40, caloriesBurned: 400 },
      { name: 'Gym Workout', duration: 60, caloriesBurned: 350 },
    ];

    for (const ra of randomActivities) {
      const scale = 0.8 + Math.random() * 0.4;
      await prisma.activity.create({
        data: {
          name: ra.name,
          duration: Math.round(ra.duration * scale),
          caloriesBurned: Math.round(ra.caloriesBurned * scale),
          timestamp: new Date(pastDate.getTime() + 10 * 60 * 60 * 1000 + Math.random() * 8 * 60 * 60 * 1000),
          userId: user.id,
        },
      });
    }
  }

  console.log('Seeding database complete!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
