import { site, docPages } from '$lib/site';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
	const docs = docPages.map((d) => `- [${d.title}](${site.url}/docs/${d.slug}/)`).join('\n');
	const body = `# ${site.name}

> ${site.name} is a native log tailer for macOS: tail -f with regex colour highlighting, tabs, search and an AI assistant. It opens gigabyte files instantly. Built in Rust and Swift by BogenTech AS (https://www.bogentech.no).

The macOS app is a free download from the Mac App Store, with ctail Pro as a one-time in-app purchase. Cross-platform builds for Linux and Windows are attached to the GitHub releases.

## Links

- [Website](${site.url}/)
- [Features](${site.url}/features/)
- [Download and install](${site.url}/download/)
- [Source code](${site.github})
- [Releases](${site.releases})
- [Latest release](${site.latestRelease})
- [Issues](${site.issues})
- [Privacy policy](${site.url}/privacy/)

## Install

- macOS: Mac App Store (see ${site.url}/download/). Requires ${site.minMacOS} or later.
- Linux and Windows: .deb, .rpm, .apk, Arch package, tarball or zip from ${site.latestRelease}
- From source: \`git clone ${site.github}.git && cd ctail/macos && swift build\`

## Documentation

${docs}
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
