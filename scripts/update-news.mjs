import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const FEED = 'https://www.flibat.com/news/rss.xml';
const COUNT = 3;
const root = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const CARDS = root('assets/news');
const README = root('profile/README.md');
const FONT = pathToFileURL(root('scripts/inter.woff2')).href;
const CHROME =
	process.env.CHROME ??
	(process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : 'google-chrome');

const decode = (text) =>
	text
		.replace(/&quot;/g, '"')
		.replace(/&#39;|&apos;/g, "'")
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&amp;/g, '&');

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const tag = (item, name) => decode(item.match(new RegExp(`<${name}[^>]*?>([^]*?)</${name}>`))?.[1].trim() ?? '');

/** One post drawn like a card on flibat.com/news: cover, then tag and date, then title. */
const page = ({ cover, tag, date, title }) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Inter;src:url("${FONT}");font-weight:100 900}
html,body{margin:0;width:300px;height:246px;background:transparent;font-family:Inter,sans-serif;overflow:hidden}
.cover{width:298px;height:156px;border:1px solid #1d1d2a;border-radius:14px;background:#101018 url("${cover}") center/cover}
.meta{display:flex;gap:12px;align-items:center;margin-top:12px;color:#a1a1b4;font-size:14px}
.tag{font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.title{margin-top:6px;color:#e6dfd3;font-size:17.5px;font-weight:600;line-height:1.4;letter-spacing:-.01em;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
</style><div class="cover"></div><div class="meta"><span class="tag">${escape(tag)}</span><span>${date}</span></div><div class="title">${escape(title)}</div>`;

const response = await fetch(FEED);
if (!response.ok) throw new Error(`Could not read ${FEED}: ${response.status}`);

const posts = [...(await response.text()).matchAll(/<item>([^]*?)<\/item>/g)].slice(0, COUNT).map(([, item]) => ({
	title: tag(item, 'title'),
	link: tag(item, 'link'),
	tag: tag(item, 'category'),
	cover: item.match(/<enclosure url="([^"]+)"/)?.[1],
	date: new Date(tag(item, 'pubDate')).toLocaleDateString('en-US', {
		month: 'short',
		day: 'numeric',
		year: 'numeric',
		timeZone: 'UTC',
	}),
}));

mkdirSync(CARDS, { recursive: true });
const keep = new Set();
const images = [];

for (const post of posts) {
	const slug = post.link.split('/').pop();
	const file = `${slug}.png`;
	keep.add(file);
	const cover = post.cover
		? `data:image/png;base64,${Buffer.from(await (await fetch(post.cover)).arrayBuffer()).toString('base64')}`
		: '';
	const html = `${CARDS}/${slug}.html`;
	writeFileSync(html, page({ ...post, cover }));
	execFileSync(
		CHROME,
		[
			'--headless=new',
			'--no-sandbox',
			'--disable-gpu',
			'--hide-scrollbars',
			'--default-background-color=00000000',
			'--force-device-scale-factor=2',
			'--window-size=300,246',
			`--screenshot=${CARDS}/${file}`,
			pathToFileURL(html).href,
		],
		{ stdio: 'ignore' },
	);
	rmSync(html);
	images.push(`<a href="${post.link}"><img src="../assets/news/${file}" width="226" height="185" alt="${escape(post.title)}" /></a>`);
}

for (const old of readdirSync(CARDS)) if (!keep.has(old)) rmSync(`${CARDS}/${old}`);

const section = `<!-- news:start -->\n<p align="center">\n  ${images.join('\n  ')}\n</p>\n<!-- news:end -->`;
writeFileSync(README, readFileSync(README, 'utf8').replace(/<!-- news:start -->[^]*<!-- news:end -->/, section));
