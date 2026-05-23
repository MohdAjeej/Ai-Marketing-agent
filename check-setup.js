#!/usr/bin/env node

/**
 * Setup checker for AI Marketing Agent
 * Verifies all dependencies and services are ready
 */

import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';

const execAsync = promisify(exec);

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function success(message) {
  log(`✅ ${message}`, 'green');
}

function error(message) {
  log(`❌ ${message}`, 'red');
}

function warning(message) {
  log(`⚠️  ${message}`, 'yellow');
}

function info(message) {
  log(`ℹ️  ${message}`, 'cyan');
}

async function checkNodeVersion() {
  try {
    const { stdout } = await execAsync('node --version');
    const version = stdout.trim();
    const majorVersion = parseInt(version.slice(1).split('.')[0]);
    
    if (majorVersion >= 18) {
      success(`Node.js ${version} (✓ version 18+ required)`);
      return true;
    } else {
      error(`Node.js ${version} (✗ version 18+ required)`);
      return false;
    }
  } catch (err) {
    error('Node.js not found');
    return false;
  }
}

async function checkNpm() {
  try {
    const { stdout } = await execAsync('npm --version');
    success(`npm ${stdout.trim()}`);
    return true;
  } catch (err) {
    error('npm not found');
    return false;
  }
}

async function checkMongoDB() {
  try {
    const { stdout } = await execAsync('mongod --version');
    const version = stdout.split('\n')[0];
    success(`MongoDB installed: ${version}`);
    
    // Try to connect
    try {
      await execAsync('mongosh --eval "db.version()" --quiet', { timeout: 3000 });
      success('MongoDB is running and accessible');
      return true;
    } catch {
      warning('MongoDB is installed but not running');
      info('Start MongoDB:');
      info('  Mac: brew services start mongodb-community');
      info('  Windows: net start MongoDB');
      info('  Linux: sudo systemctl start mongod');
      return false;
    }
  } catch (err) {
    warning('MongoDB not found locally');
    info('Options:');
    info('  1. Install MongoDB: https://www.mongodb.com/try/download/community');
    info('  2. Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas');
    info('  3. Use Docker: docker run -d -p 27017:27017 mongo');
    return false;
  }
}

function checkEnvFile() {
  const envPath = path.join(process.cwd(), '.env');
  if (fs.existsSync(envPath)) {
    success('.env file exists');
    
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const hasPort = envContent.includes('PORT=');
    const hasMongoUri = envContent.includes('MONGODB_URI=');
    const hasJwtSecret = envContent.includes('JWT_SECRET=');
    const hasClientOrigin = envContent.includes('CLIENT_ORIGIN=');
    
    if (hasPort && hasMongoUri && hasJwtSecret && hasClientOrigin) {
      success('All required environment variables are set');
      return true;
    } else {
      warning('Some environment variables are missing');
      if (!hasPort) info('  Missing: PORT');
      if (!hasMongoUri) info('  Missing: MONGODB_URI');
      if (!hasJwtSecret) info('  Missing: JWT_SECRET');
      if (!hasClientOrigin) info('  Missing: CLIENT_ORIGIN');
      return false;
    }
  } else {
    error('.env file not found');
    info('Copy .env.example to .env:');
    info('  Windows: copy .env.example .env');
    info('  Mac/Linux: cp .env.example .env');
    return false;
  }
}

function checkNodeModules() {
  const rootModules = path.join(process.cwd(), 'node_modules');
  const frontendModules = path.join(process.cwd(), 'frontend', 'node_modules');
  
  let allGood = true;
  
  if (fs.existsSync(rootModules)) {
    success('Root node_modules exists');
  } else {
    error('Root node_modules not found');
    info('Run: npm install');
    allGood = false;
  }
  
  if (fs.existsSync(frontendModules)) {
    success('Frontend node_modules exists');
  } else {
    error('Frontend node_modules not found');
    info('Run: cd frontend && npm install');
    allGood = false;
  }
  
  return allGood;
}

async function checkPorts() {
  const checkPort = async (port, service) => {
    try {
      const command = process.platform === 'win32'
        ? `netstat -an | findstr :${port}`
        : `lsof -i :${port}`;
      
      await execAsync(command);
      warning(`Port ${port} (${service}) is already in use`);
      return false;
    } catch {
      success(`Port ${port} (${service}) is available`);
      return true;
    }
  };
  
  const port5000 = await checkPort(5000, 'Backend');
  const port5173 = await checkPort(5173, 'Frontend');
  const port27017 = await checkPort(27017, 'MongoDB');
  
  return port5000 && port5173;
}

function checkFrontendFiles() {
  const requiredFiles = [
    'frontend/package.json',
    'frontend/index.html',
    'frontend/vite.config.js',
    'frontend/src/App.jsx',
    'frontend/src/main.jsx',
  ];
  
  let allGood = true;
  
  for (const file of requiredFiles) {
    const filePath = path.join(process.cwd(), file);
    if (fs.existsSync(filePath)) {
      success(`${file} exists`);
    } else {
      error(`${file} not found`);
      allGood = false;
    }
  }
  
  return allGood;
}

function checkBackendFiles() {
  const requiredFiles = [
    'server/index.js',
    'server/models/User.js',
    'server/models/Campaign.js',
    'server/middleware/auth.js',
  ];
  
  let allGood = true;
  
  for (const file of requiredFiles) {
    const filePath = path.join(process.cwd(), file);
    if (fs.existsSync(filePath)) {
      success(`${file} exists`);
    } else {
      error(`${file} not found`);
      allGood = false;
    }
  }
  
  return allGood;
}

async function main() {
  log('\n🔍 AI Marketing Agent - Setup Checker\n', 'blue');
  
  log('📦 Checking System Requirements...', 'cyan');
  const nodeOk = await checkNodeVersion();
  const npmOk = await checkNpm();
  
  log('\n🗄️  Checking MongoDB...', 'cyan');
  const mongoOk = await checkMongoDB();
  
  log('\n⚙️  Checking Configuration...', 'cyan');
  const envOk = checkEnvFile();
  
  log('\n📚 Checking Dependencies...', 'cyan');
  const modulesOk = checkNodeModules();
  
  log('\n🔌 Checking Ports...', 'cyan');
  const portsOk = await checkPorts();
  
  log('\n📁 Checking Frontend Files...', 'cyan');
  const frontendOk = checkFrontendFiles();
  
  log('\n📁 Checking Backend Files...', 'cyan');
  const backendOk = checkBackendFiles();
  
  log('\n' + '='.repeat(60), 'blue');
  log('📊 Summary', 'blue');
  log('='.repeat(60), 'blue');
  
  const allChecks = [
    { name: 'System Requirements', ok: nodeOk && npmOk },
    { name: 'MongoDB', ok: mongoOk },
    { name: 'Configuration', ok: envOk },
    { name: 'Dependencies', ok: modulesOk },
    { name: 'Ports', ok: portsOk },
    { name: 'Frontend Files', ok: frontendOk },
    { name: 'Backend Files', ok: backendOk },
  ];
  
  allChecks.forEach(check => {
    if (check.ok) {
      success(check.name);
    } else {
      error(check.name);
    }
  });
  
  const allGood = allChecks.every(check => check.ok);
  
  log('\n' + '='.repeat(60), 'blue');
  
  if (allGood) {
    log('\n🎉 All checks passed! You\'re ready to go!', 'green');
    log('\nStart the application:', 'cyan');
    log('  npm run fullstack', 'yellow');
    log('\nOr run separately:', 'cyan');
    log('  Terminal 1: npm run server', 'yellow');
    log('  Terminal 2: cd frontend && npm run dev', 'yellow');
  } else {
    log('\n⚠️  Some checks failed. Please fix the issues above.', 'yellow');
    log('\nQuick fixes:', 'cyan');
    log('  1. Install dependencies: npm install && cd frontend && npm install', 'yellow');
    log('  2. Copy .env file: cp .env.example .env', 'yellow');
    log('  3. Start MongoDB (see instructions above)', 'yellow');
    log('\nFor detailed help, see TROUBLESHOOTING.md', 'cyan');
  }
  
  log('');
}

main().catch(err => {
  error(`Setup check failed: ${err.message}`);
  process.exit(1);
});
