import fs from "node:fs";
import path from "node:path";

/** True when the file has been added to /public. Checked at build time. */
export const hasAsset = (file: string) => fs.existsSync(path.join(process.cwd(), "public", file));
