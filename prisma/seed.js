const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  const categories = [
    {
      name: "Plumbing",
      description: "Leak repairs, pipe installations, and more.",
      services: {
        create: [
          { name: "Tap Repair", description: "Fixing leaky or broken taps.", basePrice: 50 },
          { name: "Pipe Installation", description: "Installing new water pipes.", basePrice: 150 },
          { name: "Drain Cleaning", description: "Clearing blocked drains.", basePrice: 80 },
        ],
      },
    },
    {
      name: "Electrical",
      description: "Wiring, fixture installations, and repairs.",
      services: {
        create: [
          { name: "Fan Installation", description: "Installing ceiling or wall fans.", basePrice: 40 },
          { name: "Switchboard Repair", description: "Fixing faulty switches or boards.", basePrice: 30 },
          { name: "Complete Re-wiring", description: "Full house electrical re-wiring.", basePrice: 500 },
        ],
      },
    },
    {
      name: "Cleaning",
      description: "Deep cleaning, sofa cleaning, and more.",
      services: {
        create: [
          { name: "Full Home Cleaning", description: "Complete deep cleaning of the house.", basePrice: 120 },
          { name: "Sofa Cleaning", description: "Deep cleaning for fabric/leather sofas.", basePrice: 60 },
          { name: "Kitchen Cleaning", description: "Specialized deep cleaning for kitchens.", basePrice: 45 },
        ],
      },
    },
  ];

  for (const category of categories) {
    await prisma.category.upsert({
      where: { name: category.name },
      update: {},
      create: category,
    });
  }

  console.log("Seed data created successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
