import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.project.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.experience.deleteMany();
  await prisma.education.deleteMany();

  // Create Skills
  await prisma.skill.createMany({
    data: [
      { name: 'NestJS', category: 'Backend', proficiency: 95 },
      { name: 'Node.js', category: 'Backend', proficiency: 90 },
      { name: 'TypeScript', category: 'Language', proficiency: 90 },
      { name: 'PostgreSQL', category: 'Database', proficiency: 85 },
      { name: 'Prisma ORM', category: 'Backend', proficiency: 90 },
      { name: 'Docker', category: 'DevOps', proficiency: 80 },
      { name: 'AWS (EC2, S3)', category: 'DevOps', proficiency: 75 },
      { name: 'CI/CD Pipelines', category: 'DevOps', proficiency: 80 },
      { name: 'Python', category: 'Language', proficiency: 80 },
      { name: 'C++', category: 'Language', proficiency: 75 },
      { name: 'JavaScript', category: 'Language', proficiency: 90 },
      { name: 'Tailwind CSS', category: 'Frontend', proficiency: 80 },
      { name: 'React', category: 'Frontend', proficiency: 75 },
      { name: 'Git & GitHub', category: 'Tools', proficiency: 90 },
      { name: 'Linux', category: 'Tools', proficiency: 85 },
      { name: 'Redis', category: 'Backend', proficiency: 75 },
    ],
  });

  // Create Projects
  await prisma.project.create({
    data: {
      title: 'SRC Ecommerce Backend',
      description: 'Scalable e-commerce backend supporting multi-role access (Super Admin, Seller, Buyer). Features JWT-based authentication, Stripe payment gateway, and real-time notifications via Firebase Cloud Messaging (FCM).',
      tags: ['Node.js', 'Express.js', 'MongoDB', 'JWT', 'Stripe', 'Firebase'],
      link: 'https://github.com/SouravChowdhuryRimel', 
    },
  });

  await prisma.project.create({
    data: {
      title: 'Project Management Application',
      description: 'Collaborative project management app with real-time updates using Socket.IO. Implemented complex queries with Prisma ORM and PostgreSQL, and integrated Redis for caching and event handling.',
      tags: ['NestJS', 'PostgreSQL', 'Prisma ORM', 'Socket.IO', 'Redis'],
      link: 'https://github.com/SouravChowdhuryRimel',
    },
  });

  // Create Experience
  await prisma.experience.createMany({
    data: [
      {
        company: 'Betopia Group',
        role: 'Backend Developer',
        description: 'Designed and developed scalable backend services using Node.js and NestJS. Managed PostgreSQL databases with Prisma ORM. Containerized applications using Docker and implemented CI/CD pipelines. Deployed on AWS and VPS.',
        startDate: new Date('2025-10-01'),
        current: true,
      },
      {
        company: 'QUPS',
        role: 'Junior QA and Test Automation Engineer',
        description: 'Performed manual and automated testing due to ensure software quality. Created test plans and collaborated with backend developers to validate APIs.',
        startDate: new Date('2025-01-01'),
        endDate: new Date('2025-08-31'),
        current: false,
      },
      {
        company: 'DQ English Medium School',
        role: 'Teacher (Math)',
        description: 'Delivered mathematics instruction to secondary-level students and assessed student performance.',
        startDate: new Date('2024-01-01'),
        endDate: new Date('2024-05-31'),
        current: false,
      },
    ],
  });

  // Create Education
  await prisma.education.createMany({
    data: [
      {
        institution: 'Daffodil International University',
        degree: 'Bachelor of Science in Computer Science and Engineering (CGPA: 3.22 / 4.00)',
        startDate: new Date('2020-01-01'),
        endDate: new Date('2024-12-31'),
        location: 'Dhaka, Bangladesh',
      },
    ],
  });

  console.log('Seed data inserted');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
