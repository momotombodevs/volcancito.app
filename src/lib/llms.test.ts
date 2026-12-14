import { llmsFullTxt, llmsTxt } from './llms';

describe('llms.txt', () => {
  it('dates every build so a cached copy is never reused', () => {
    expect(llmsTxt('2026-11-30').split('\n')[4]).toBe('Actualizado: 2026-11-30');
    expect(llmsFullTxt('2026-11-30')).toContain('Actualizado: 2026-11-30');
    expect(llmsTxt('2026-11-30')).not.toBe(llmsTxt('2026-12-01'));
  });
});
