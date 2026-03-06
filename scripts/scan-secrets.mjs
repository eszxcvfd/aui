import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.cwd();

const ignoredDirs = new Set([
  '.git',
  '.next',
  '.beads',
  'node_modules',
  'aui-app',
  'build',
  'dist',
  'out',
]);

const textExtensions = new Set([
  '.js',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.json',
  '.md',
  '.env',
  '.yaml',
  '.yml',
  '.toml',
  '.txt',
  '.prisma',
  '.css',
]);

const secretRules = [
  {
    name: 'google-client-secret-json',
    regex: /"client_secret"\s*:\s*"(?!\s*$)[^"]{8,}"/g,
  },
  {
    name: 'google-client-secret-token',
    regex: /GOCSPX-[A-Za-z0-9_-]{10,}/g,
  },
];

const findings = [];

function shouldScanFile(relativePath) {
  if (relativePath.endsWith('.env') || relativePath.endsWith('.env.local')) {
    return false;
  }

  if (relativePath.endsWith('.env.example')) {
    return true;
  }

  const dotIndex = relativePath.lastIndexOf('.');
  if (dotIndex === -1) return false;

  const extension = relativePath.slice(dotIndex);
  return textExtensions.has(extension);
}

function walk(currentDir) {
  const entries = readdirSync(currentDir);

  for (const entry of entries) {
    const absolutePath = join(currentDir, entry);
    const relativePath = relative(root, absolutePath).replace(/\\/g, '/');
    const stats = statSync(absolutePath);

    if (stats.isDirectory()) {
      if (ignoredDirs.has(entry)) {
        continue;
      }

      walk(absolutePath);
      continue;
    }

    if (!shouldScanFile(relativePath)) {
      continue;
    }

    let content = '';
    try {
      content = readFileSync(absolutePath, 'utf8');
    } catch {
      continue;
    }

    for (const rule of secretRules) {
      rule.regex.lastIndex = 0;
      const match = rule.regex.exec(content);
      if (match) {
        findings.push({
          file: relativePath,
          rule: rule.name,
          snippet: match[0].slice(0, 120),
        });
      }
    }

    const authSecretRegex = /^AUTH_GOOGLE_SECRET\s*=\s*(.+)$/gm;
    let envMatch = authSecretRegex.exec(content);

    while (envMatch) {
      const rawValue = envMatch[1].trim();
      const unquotedValue = rawValue.replace(/^['"]|['"]$/g, '');

      if (unquotedValue.length > 0 && unquotedValue !== '...') {
        findings.push({
          file: relativePath,
          rule: 'auth-google-secret-assignment',
          snippet: envMatch[0].slice(0, 120),
        });
        break;
      }

      envMatch = authSecretRegex.exec(content);
    }
  }
}

walk(root);

if (findings.length > 0) {
  console.error('Potential secret leak patterns detected:');
  for (const finding of findings) {
    console.error(`- ${finding.file} [${finding.rule}] ${finding.snippet}`);
  }
  process.exit(1);
}

console.log('No secret leak patterns detected.');
