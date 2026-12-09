import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { dictionaries } from '../i18n';

describe('i18n dictionaries & static assets integrity', () => {
  it('keeps experience, education and stack counts aligned between PT and EN', () => {
    expect(dictionaries.pt.experience.items.length).toBe(dictionaries.en.experience.items.length);
    expect(dictionaries.pt.areas.items.length).toBe(dictionaries.en.areas.items.length);
    expect(dictionaries.pt.education.academic.length).toBe(dictionaries.en.education.academic.length);
    expect(dictionaries.pt.education.certifications.length).toBe(
      dictionaries.en.education.certifications.length,
    );
    expect(dictionaries.pt.skills.stack.length).toBe(dictionaries.en.skills.stack.length);
    expect(dictionaries.pt.skills.competencies.length).toBe(
      dictionaries.en.skills.competencies.length,
    );
  });

  it('verifies every CV PDF referenced in PT and EN exists in public/', () => {
    const publicDir = resolve(process.cwd(), 'public');
    const allDownloads = [...dictionaries.pt.downloads.items, ...dictionaries.en.downloads.items];

    expect(allDownloads.length).toBeGreaterThan(0);

    for (const item of allDownloads) {
      const filePath = resolve(publicDir, item.href);
      expect(existsSync(filePath), `Missing PDF asset: ${item.href}`).toBe(true);
    }
  });

  it('verifies profile image exists in public/images', () => {
    const imagePath = resolve(process.cwd(), 'public/images/tiago-oliveira.jpg');
    expect(existsSync(imagePath)).toBe(true);
  });
});
