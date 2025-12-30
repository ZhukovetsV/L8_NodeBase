const path = require('path');
const fs = require('fs');

console.log('=== НАЧАЛО ПРОГРАММЫ ===');
console.log('Рабочая папка:', __dirname);

const envPath = path.join(__dirname, '.env');
console.log('Путь к .env:', envPath);

if (fs.existsSync(envPath)) {
  console.log('.env файл найден');
  
  const envContent = fs.readFileSync(envPath, 'utf8');
  const lines = envContent.split('\n');
  
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith('#')) {
      const equalsIndex = trimmed.indexOf('=');
      if (equalsIndex !== -1) {
        const key = trimmed.substring(0, equalsIndex).trim();
        const value = trimmed.substring(equalsIndex + 1).trim();
        process.env[key] = value;
      }
    }
  }
} else {
  console.log('Внимание: .env файл не найден');
  process.env.FIRST_NAME = 'Владислав';
  process.env.LAST_NAME = 'Жуковец';
  process.env.GROUP = 'Т-391';
  process.env.NUMBER = '7';
  process.env.MODE = 'user';
}

console.log('\nЗагруженные переменные:');
console.log('FIRST_NAME:', process.env.FIRST_NAME);
console.log('LAST_NAME:', process.env.LAST_NAME);
console.log('GROUP:', process.env.GROUP);
console.log('NUMBER:', process.env.NUMBER);
console.log('MODE:', process.env.MODE);

if (process.env.NODE_ENV) {
  const envFile = `.env.${process.env.NODE_ENV}`;
  const envFilePath = path.join(__dirname, envFile);
  
  if (fs.existsSync(envFilePath)) {
    console.log('Дополнительный файл:', envFile);
    
    const envContent = fs.readFileSync(envFilePath, 'utf8');
    const lines = envContent.split('\n');
    
    for (const line of lines) {
      const trimmed = line.trim();
      if (trimmed && !trimmed.startsWith('#')) {
        const equalsIndex = trimmed.indexOf('=');
        if (equalsIndex !== -1) {
          const key = trimmed.substring(0, equalsIndex).trim();
          const value = trimmed.substring(equalsIndex + 1).trim();
          process.env[key] = value;
        }
      }
    }
  }
}

console.log('\n=== ЛАБОРАТОРНАЯ РАБОТА №8 ===');
console.log('Студент:', process.env.FIRST_NAME, process.env.LAST_NAME);
console.log('Группа:', process.env.GROUP);
console.log('Номер по списку:', process.env.NUMBER);
console.log('Режим:', process.env.MODE);
console.log('===========================\n');

const osModule = require('./os/index.js');
const bcrypt = require('bcrypt');

osModule.checkFreeMemory();

if (process.env.MODE === 'admin') {
  osModule.getOSInfo();
}

async function hashPasswords() {
  console.log('=== ХЕШИРОВАНИЕ ПАРОЛЕЙ ===');
  const passwords = [];
  for (let i = 1; i <= 13; i++) {
    passwords.push(`password${i}`);
  }
  
  const startTime = Date.now();
  
  for (let i = 0; i < passwords.length; i++) {
    const passStart = Date.now();
    const hash = await bcrypt.hash(passwords[i], 10);
    const passTime = Date.now() - passStart;
    console.log(`Пароль ${i + 1}: ${passTime}мс`);
  }
  
  const totalTime = Date.now() - startTime;
  console.log(`Общее время: ${totalTime}мс`);
  console.log('Вывод: время хеширования зависит от нагрузки системы');
}

hashPasswords().catch(console.error);