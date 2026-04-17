const packages = Object.entries({
  ...require('../package.json').dependencies,
  ...require('../package.json').devDependencies,
});

const appName = process.env.APP_NAME || 'docker-npm';
const appEnv = process.env.APP_ENV || 'development';

function listPackages() {
  return packages.map(([name, version]) => ({ name, version }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function main() {
  console.log(`=== ${appName} | env=${appEnv} | node=${process.version} ===\n`);
  console.log('Installed packages:');
  console.log('-'.repeat(40));
  listPackages().forEach(({ name, version }) => {
    console.log(`  ${name}: ${version}`);
  });
  console.log('-'.repeat(40));
  console.log(`Total: ${packages.length} packages`);
}

module.exports = { listPackages };

if (require.main === module) {
  main();
}
