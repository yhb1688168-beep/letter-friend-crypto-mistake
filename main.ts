// Write the Letter a Friend Needs After Their First Crypto Mistake
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Dear friend,\n\nYou didn't lose money because you're foolish; you lost it because the chart made greed feel like research. Keep the lesson, not the shame: never buy what you can't explain, and never risk rent on a coin named like a cartoon. Your first mistake only becomes tuition if you stop paying it twice.\n\nI'm proud you told me. We'll laugh about this when it's just a story.\n\n— Me";
const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n");
