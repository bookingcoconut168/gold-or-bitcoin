import { mkdirSync, writeFileSync } from "node:fs";

// Gold or Bitcoin: One Line, One Year Out.
// Pick: gold. Grounded 2026-12-05/06: gold ~$3,795/oz, rebounding from
// ~$3,628 on Dec 1; Bitcoin ~$43,000, down ~27% in 7 days on a
// liquidation cascade ($3.8bn forced selling, flash crash to ~$41k).
// Central-bank reserve demand is unleveraged; Bitcoin's crash shows
// leveraged, correlated risk-asset behaviour, not a store of value.
// The risk faced: gold's own threat is rising real yields.
const LINE =
  "Gold: central-bank demand is unleveraged while Bitcoin fell 27% in a week on forced selling; its risk is rising real yields, not a cascade.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
