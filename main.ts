// One Line for 2027: Bitcoin and AI — a single honest, checkable prediction.
//
// Draft 1: "By the end of 2027, AI agents will use Bitcoin to pay each other
//   for compute and data, making BTC the money of the machine economy."
// Critique: pure hype in the field's stock phrasing ("money of the machine
//   economy"), no confidence level, and nothing in it could be proven wrong
//   at the end of 2027 — some agent somewhere paying in BTC would "confirm"
//   it. It also ignores why an agent would not spend BTC.
//
// Draft 2: "I'd bet 65% that by end-2027 under 1% of AI-agent payments
//   settle in BTC: agents will spend stablecoins on APIs, while humans keep
//   BTC as savings they won't let bots touch."
// Critique: the contrarian mechanism is the real thought — agents need a
//   stable unit of account, and humans hoard the asset they expect to rise
//   rather than hand it to a bot. But "under 1% of payments" is unmeasurable:
//   no public ledger counts agent payments, so 2027 could never settle it.
//
// Revision: keep the mechanism, swap the unmeasurable share for a named,
//   observable event — whether the three big labs' agents spend BTC by
//   default — pin it to a date, state the confidence plainly, and name the
//   reason (APIs are priced in dollars) instead of just asserting the split.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Parent revision 1: "spend BTC" could be settled by a demo; "check out in
// BTC by default" names the observable product behaviour that settles it.
// Parent revision 2: "savings humans won't delegate" was abstract; a vault
// key humans keep in their own pocket is the concrete reason agents get cash.
// Revision 3: "OpenAI, Anthropic and Google agents still won't" could be
// read collectively, leaving unclear whether one lab defaulting to BTC
// falsifies it. "None of ..." makes any single lab's default a falsifier.
// Revision 4: "check out in BTC by default" was wordy and "humans keep the
// BTC vault key" passive — it never said keep it from whom. "Default to BTC
// checkout" keeps the observable test in fewer words, freeing room for the
// active refusal: humans won't hand bots its (BTC's) vault key.
const LINE =
  "65% confident: by 31 Dec 2027, none of OpenAI, Anthropic or Google's agents will default to BTC checkout — dollar-priced APIs make stablecoins agent cash, and humans won't hand bots its vault key.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error(`entry must be one non-blank line of 1-200 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote ${chars}-character line to ${join(outDir, "entry.txt")}`);
