import 'dotenv/config';
import { db } from './index';
import { user, agents } from './schema';

async function seed() {
  console.log('🌱 Seeding database...');

  // Password is 'password123'
  const hashedPassword = 'ed7fb9e308884d1ae7f59f4abb6b0317:eb377d43a291627ee8da77eac48171379f0021543949d8f99403a9bb3d98520d9af42a61560170c10d7d69210b36a032bf0bd469487bde9d370435239886e43e';

  const premiumUserId = 'user_premium_001';
  const freeUserId = 'user_free_001';

  console.log('👤 Seeding users...');
  
  await db.insert(user).values([
    {
      id: premiumUserId,
      name: 'Premium Tester',
      email: 'premium@example.com',
      password: hashedPassword,
      isPremium: true,
      emailVerified: true,
    },
    {
      id: freeUserId,
      name: 'Free Tester',
      email: 'free@example.com',
      password: hashedPassword,
      isPremium: false,
      emailVerified: true,
    }
  ]).onConflictDoNothing();

  console.log('🤖 Seeding agents...');

  const sampleAgents = [
    {
      id: 'agent_premium_1',
      name: 'Pro Strategy Bot',
      userId: premiumUserId,
      instructions: 'You are a high-level strategic advisor. Focus on long-term goals and market trends.',
    },
    {
      id: 'agent_free_1',
      name: 'Basic Assistant',
      userId: freeUserId,
      instructions: 'You are a simple meeting assistant. Note down the main topics of discussion.',
    },
  ];

  for (const agent of sampleAgents) {
    await db.insert(agents).values(agent).onConflictDoNothing();
    console.log(`✅ Seeded agent: ${agent.name}`);
  }

  console.log('✨ Seeding complete!');
  console.log('\n--- Login Details ---');
  console.log('Premium: premium@example.com / password123');
  console.log('Free: free@example.com / password123');
  console.log('---------------------\n');

  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
