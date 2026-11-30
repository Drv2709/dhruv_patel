import { ArrowLeft } from "lucide-react";

const MIT = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

const ISC = `Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted, provided that the above copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.`;

type Item = { name: string; license: string; holder: string; url: string; note: string };

const shipped: Item[] = [
  { name: "React and React DOM", license: "MIT", holder: "Copyright (c) Meta Platforms, Inc. and affiliates", url: "https://github.com/facebook/react", note: "UI library, bundled into the site." },
  { name: "Lucide React", license: "ISC (portions MIT)", holder: "Copyright (c) Lucide Contributors; portions Copyright (c) Cole Bemis, from Feather (MIT)", url: "https://github.com/lucide-icons/lucide", note: "Icons, bundled into the site." },
  { name: "Inter typeface", license: "SIL Open Font License 1.1", holder: "Copyright (c) The Inter Project Authors", url: "https://github.com/rsms/inter", note: "Loaded from Google Fonts when the visitor's system has no preferred font. Full license: https://openfontlicense.org" },
];

const build: Item[] = [
  { name: "Tailwind CSS", license: "MIT", holder: "Copyright (c) Tailwind Labs, Inc.", url: "https://github.com/tailwindlabs/tailwindcss", note: "Generates the site's CSS at build time." },
  { name: "Vite and @vitejs/plugin-react", license: "MIT", holder: "Copyright (c) Vite contributors", url: "https://github.com/vitejs/vite", note: "Build tooling." },
  { name: "PostCSS and Autoprefixer", license: "MIT", holder: "Copyright (c) Andrey Sitnik", url: "https://github.com/postcss/postcss", note: "CSS processing at build time." },
  { name: "TypeScript", license: "Apache License 2.0", holder: "Copyright (c) Microsoft Corporation", url: "https://github.com/microsoft/TypeScript", note: "Type checking at build time. Full license: https://www.apache.org/licenses/LICENSE-2.0" },
];

function List({ items }: { items: Item[] }) {
  return (
    <ul className="divide-y divide-white/10">
      {items.map((i) => (
        <li key={i.name} className="py-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <a href={i.url} target="_blank" rel="noreferrer" className="font-medium text-white hover:text-link">{i.name}</a>
            <span className="text-sm text-zinc-500">{i.license}</span>
          </div>
          <p className="mt-1 text-sm text-zinc-400">{i.holder}</p>
          <p className="mt-1 text-sm text-zinc-500">{i.note}</p>
        </li>
      ))}
    </ul>
  );
}

export default function Notices() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
      <a href="#top" className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"><ArrowLeft size={16} /> Back to site</a>
      <h1 className="mt-8 text-4xl font-semibold tracking-tight sm:text-5xl">Third-party notices</h1>
      <p className="mt-5 leading-relaxed text-zinc-400">
        This site is built on open-source software. Each project below is used under the license shown, and its copyright notice and license text are reproduced here as those licenses require. This site does not set cookies, store data in your browser, or use analytics. The one outside request it makes is for the Inter font from Google Fonts, which receives your IP address as part of that request.
      </p>

      <h2 className="mb-2 mt-14 text-xl font-semibold">Included in the site</h2>
      <List items={shipped} />
      <h2 className="mb-2 mt-14 text-xl font-semibold">Used to build the site</h2>
      <List items={build} />

      <h2 className="mb-4 mt-14 text-xl font-semibold">MIT License</h2>
      <p className="mb-3 text-sm text-zinc-500">Applies to React, Tailwind CSS, Vite, PostCSS, Autoprefixer, and the MIT-licensed portions of Lucide, each with its own copyright holder listed above.</p>
      <pre className="card whitespace-pre-wrap p-6 text-xs leading-relaxed text-zinc-400">{MIT}</pre>

      <h2 className="mb-4 mt-14 text-xl font-semibold">ISC License</h2>
      <p className="mb-3 text-sm text-zinc-500">Applies to Lucide.</p>
      <pre className="card whitespace-pre-wrap p-6 text-xs leading-relaxed text-zinc-400">{ISC}</pre>

      <p className="mt-14 text-sm leading-relaxed text-zinc-500">
        Exact copyright lines are in each package's LICENSE file inside <code className="text-zinc-300">node_modules</code>. If you add or remove dependencies, update this page to match.
      </p>
    </main>
  );
}
