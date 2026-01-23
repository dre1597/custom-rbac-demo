import * as crypto from 'node:crypto';
import * as fs from 'node:fs';
import * as path from 'node:path';

function generateKeyPair() {
  return crypto.generateKeyPairSync('rsa', {
    modulusLength: 2048,
    publicKeyEncoding: {
      type: 'spki',
      format: 'pem',
    },
    privateKeyEncoding: {
      type: 'pkcs8',
      format: 'pem',
    },
  });
}

function formatKeyForEnv(key: string): string {
  return `"${key.replaceAll('\n', '\\n')}"`;
}

function updateEnvFile() {
  const envPath = path.join(__dirname, '..', '..', '.env');
  let envContent = '';

  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, 'utf8');
  } else {
    const examplePath = path.join(__dirname, '.env.example');
    if (fs.existsSync(examplePath)) {
      envContent = fs.readFileSync(examplePath, 'utf8');
    }
  }

  console.log('Generating RSA keys for JWT...');
  const jwtKeys = generateKeyPair();
  console.log('Generating RSA keys for Refresh Token...');
  const refreshKeys = generateKeyPair();

  const keysToUpdate = {
    JWT_PRIVATE_KEY: formatKeyForEnv(jwtKeys.privateKey),
    JWT_PUBLIC_KEY: formatKeyForEnv(jwtKeys.publicKey),
    JWT_REFRESH_PRIVATE_KEY: formatKeyForEnv(refreshKeys.privateKey),
    JWT_REFRESH_PUBLIC_KEY: formatKeyForEnv(refreshKeys.publicKey),
  };

  const lines = envContent.split(/\r?\n/);

  for (const [key, value] of Object.entries(keysToUpdate)) {
    const index = lines.findIndex((line) => line.startsWith(`${key}=`));
    if (index === -1) {
      lines.push(`${key}=${value}`);
    } else {
      lines[index] = `${key}=${value}`;
    }
  }

  fs.writeFileSync(envPath, lines.join('\n'), 'utf8');
  console.log('Keys successfully appended/updated in .env');
}

updateEnvFile();
