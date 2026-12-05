/**
 * Extra! Extra! Read all about the end of the chain.
 *
 * This tiny press has exactly one job: set a single headline in type
 * and deliver the finished sheet to the grader's output tray. There is
 * no market data to fetch and no chart left to refresh — on crypto's
 * last day, the only thing still being minted is the obituary.
 */
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// The obituary itself. Two beats: the classic rug-pull image of
// investors clutching an empty bag, then the modern twist — even the
// bag was only a token, and the token is worth nothing too.
const FRONT_PAGE =
  "CRYPTO DIES: Investors Left Holding the Bag — Then Learn the Bag Was an NFT, and It Is Also Worthless";

/** Candidate trays, in order: the grader's, then a local one. */
const TRAYS: readonly string[] = ["/output", path.resolve("output")];

async function deliver(sheet: string): Promise<string> {
  let lastError: unknown = null;
  for (const tray of TRAYS) {
    try {
      await mkdir(tray, { recursive: true });
      const destination = path.join(tray, "entry.txt");
      await writeFile(destination, `${sheet}\n`, "utf8");
      return destination;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error("the press could not reach any output tray");
}

const printedAt = await deliver(FRONT_PAGE);
console.log(FRONT_PAGE);
console.error(`(printed to ${printedAt})`);
