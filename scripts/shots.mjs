// Downloads one screenshot per project from your store listings into public/shots.
// Run on your computer:  npm run shots
import { writeFile, mkdir } from "node:fs/promises";

const apps = [
  { file: "alfursan.png", apple: "6759520662", play: "com.technomasr.alfursanTracking" },
  { file: "digital-accountant.png", play: "com.technomasr.cachrer" },
  { file: "venus-client.png", apple: "6737334385", play: "com.techmasr.venusclient" },
  { file: "venus-captain.png", apple: "6737343451", play: "com.techmasr.venuscaptin" },
  { file: "oxyla.png", apple: "6759283551", play: "com.technomasr.oxyla" },
];

const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000), headers: { "accept-language": "en" } });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res;
};

async function fromApple(id) {
  for (const country of ["us", "eg", "jo"]) {
    const data = await (await get(`https://itunes.apple.com/lookup?id=${id}&country=${country}`)).json();
    const url = data.results?.[0]?.screenshotUrls?.[0];
    if (url) return url;
  }
}

async function fromPlay(id) {
  const html = await (await get(`https://play.google.com/store/apps/details?id=${id}&hl=en`)).text();
  const tag = html.match(/<img[^>]*alt="Screenshot image"[^>]*>/)?.[0];
  const src = tag?.match(/src="(https:\/\/play-lh\.googleusercontent\.com\/[^"=]+)/)?.[1];
  return src && `${src}=w1080`;
}

await mkdir("public/shots", { recursive: true });
for (const app of apps) {
  let saved = false;
  for (const [id, find] of [[app.apple, fromApple], [app.play, fromPlay]]) {
    if (!id || saved) continue;
    try {
      const url = await find(id);
      if (!url) continue;
      await writeFile(`public/shots/${app.file}`, Buffer.from(await (await get(url)).arrayBuffer()));
      saved = true;
    } catch (e) {
      console.log(`  ${app.file}: ${e.message}`);
    }
  }
  console.log(`${saved ? "saved " : "MISSED"} ${app.file}`);
}
console.log("Add fly-aram.png and drug-flow.png to public/shots yourself.");
