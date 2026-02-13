import { COMPANY_BEHAVIOR_KB } from "../../mock/company_behavior";
import { createResource } from "../actions/resources";

const runSeed = async () => {
  const behavior = COMPANY_BEHAVIOR_KB;

  for (const item in behavior) {
    await createResource({ content: behavior[item] });
  }
  console.log("Seeding completed");
  process.exit(0);
};

runSeed().catch((err) => {
  console.error("Seeding failed");
  console.error(err);
  process.exit(1);
});
