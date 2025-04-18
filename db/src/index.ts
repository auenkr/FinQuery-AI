import { seedDB } from "./utils/seedDb";
import { seedPrice } from "./utils/seedPrice";


async function main() {
  console.log("Seeding DB");
  await seedDB();
  console.log("Seeding DB completed");

  console.log("Seeding Price");
  await seedPrice();
  console.log("Seeding completed");
}

main();