import 'dotenv/config';
import { db } from './index';
import { agents } from './schema';

async function seed() {
  console.log('🌱 Seeding database...');

  const userId = 'qXrhBKC45kjcb0VAxJ2mCcsIPQv3BVuL'; // ID for testuser@example.com

  const sampleAgents = [
    {
      name: 'Meeting Assistant',
      userId: userId,
      instructions: 'You are a professional meeting assistant. Your goal is to take notes, summarize key points, and track action items from recordings.',
    },
    {
      name: 'Product Manager Bot',
      userId: userId,
      instructions: 'You are a senior product manager. Analyze the meeting transcript to identify user needs, feature requests, and technical constraints.',
    },
    {
      name: 'Developer Advocate',
      userId: userId,
      instructions: 'Focus on technical discussions. Identify any developer concerns, documentation gaps, or API feedback mentioned in the meeting.',
    },
  ];

  for (const agent of sampleAgents) {
    await db.insert(agents).values(agent);
    console.log(`✅ Seeded agent: ${agent.name}`);
  }

  console.log('✨ Seeding complete!');
  process.exit(0);
}

seed().catch((error) => {
  console.error('❌ Seeding failed:', error);
  process.exit(1);
});
