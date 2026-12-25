import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { ISSUES, getAdjacentIssues, getIssueById, getIssueHref } from '../src/data/issues';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC_DIR = path.join(ROOT, 'src');
const PAGES_DIR = path.join(SRC_DIR, 'pages');
const DIST_DIR = path.join(ROOT, 'dist');

function walkFiles(dir: string, exts: string[]): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full, exts));
    } else if (exts.some((ext) => entry.name.endsWith(ext))) {
      results.push(full);
    }
  }
  return results;
}

describe('SONORA ZINE — Executable Engineering Guardrails', () => {
  it('registers all 20 unique issues in ascending order with matching MDX pages', () => {
    expect(ISSUES.length).toBe(20);
    const ids = ISSUES.map((i) => i.id);
    expect(new Set(ids).size).toBe(20);
    expect(ids[0]).toBe('01');
    expect(ids[ids.length - 1]).toBe('20');

    for (const issue of ISSUES) {
      const mdxPath = path.join(PAGES_DIR, issue.mdxFile);
      expect(fs.existsSync(mdxPath), `Missing page file: ${issue.mdxFile}`).toBe(true);
    }
    expect(fs.existsSync(path.join(PAGES_DIR, 'archive.astro'))).toBe(true);
  });

  it('forbids Tone.js imports anywhere in src/ (single acoustic smplr bus rule)', () => {
    const sourceFiles = walkFiles(SRC_DIR, ['.ts', '.tsx', '.astro', '.mdx', '.js', '.mjs']);
    const offenders: string[] = [];
    for (const file of sourceFiles) {
      const content = fs.readFileSync(file, 'utf8');
      if (/from\s+['"]tone['"]|require\(['"]tone['"]\)/.test(content)) {
        offenders.push(path.relative(ROOT, file));
      }
    }
    expect(offenders, `Disallowed Tone.js imports found: ${offenders.join(', ')}`).toEqual([]);
  });

  it('forbids hardcoded machine-specific Windows paths in docs and skills', () => {
    const docsToCheck = [
      path.join(ROOT, 'README.md'),
      path.join(ROOT, 'DESIGN.md'),
      path.join(ROOT, '.agents/skills/sonora-zine-author/SKILL.md'),
    ].filter((p) => fs.existsSync(p));

    for (const file of docsToCheck) {
      const content = fs.readFileSync(file, 'utf8');
      expect(
        content,
        `Hardcoded local path found in ${path.relative(ROOT, file)}`
      ).not.toMatch(/[A-Za-z]:\\sonora-zine/i);
    }
  });

  it('computes adjacent issues and normalized base URLs accurately', () => {
    expect(getIssueById('01').short).toBe('情绪');
    expect(getAdjacentIssues('01').prev).toBeNull();
    expect(getAdjacentIssues('01').next?.id).toBe('02');
    expect(getAdjacentIssues('10').prev?.id).toBe('09');
    expect(getAdjacentIssues('10').next?.id).toBe('11');
    expect(getAdjacentIssues('20').prev?.id).toBe('19');
    expect(getAdjacentIssues('20').next).toBeNull();

    expect(getIssueHref('/sonora-zine', '')).toBe('/sonora-zine/');
    expect(getIssueHref('/sonora-zine/', 'issue-02/')).toBe('/sonora-zine/issue-02/');
    expect(getIssueHref('/sonora-zine', 'archive/')).toBe('/sonora-zine/archive/');
  });

  it('verifies built dist/ HTML routes, Open Graph tags, and every chapter nav anchor', () => {
    expect(fs.existsSync(DIST_DIR), 'dist/ missing — run npm run build before npm run test').toBe(true);

    // Archive route
    const archiveHtmlPath = path.join(DIST_DIR, 'archive', 'index.html');
    expect(fs.existsSync(archiveHtmlPath), 'Missing built /archive/index.html').toBe(true);
    const archiveHtml = fs.readFileSync(archiveHtmlPath, 'utf8');
    expect(archiveHtml).toContain('og:title');
    expect(archiveHtml).toContain('20 期全书架');

    // All 20 issue routes + anchors + SEO + footer
    for (const issue of ISSUES) {
      const htmlPath = issue.slug
        ? path.join(DIST_DIR, issue.slug.replace(/\/$/, ''), 'index.html')
        : path.join(DIST_DIR, 'index.html');
      expect(fs.existsSync(htmlPath), `Missing built HTML for Issue ${issue.id}`).toBe(true);

      const html = fs.readFileSync(htmlPath, 'utf8');
      expect(html, `Missing og:title in Issue ${issue.id}`).toContain('property="og:title"');
      expect(html, `Missing twitter:card in Issue ${issue.id}`).toContain('name="twitter:card"');
      expect(html, `Missing editorial footer in Issue ${issue.id}`).toContain('<footer');

      for (const nav of issue.navItems) {
        const id = nav.href.replace(/^#/, '');
        const hasAnchor = html.includes(`id="${id}"`) || html.includes(`id='${id}'`);
        expect(
          hasAnchor,
          `Broken nav anchor "${nav.href}" (${nav.label}) in built Issue ${issue.id}`
        ).toBe(true);
      }
    }
  });
});
