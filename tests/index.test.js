const { listPackages } = require('../src/index');

describe('listPackages', () => {
  test('returns an array', () => {
    expect(Array.isArray(listPackages())).toBe(true);
  });

  test('each entry has name and version', () => {
    listPackages().forEach(pkg => {
      expect(pkg).toHaveProperty('name');
      expect(pkg).toHaveProperty('version');
    });
  });

  test('packages are sorted alphabetically', () => {
    const names = listPackages().map(p => p.name);
    expect(names).toEqual([...names].sort());
  });

  test('at least 10 packages present', () => {
    expect(listPackages().length).toBeGreaterThanOrEqual(10);
  });
});
