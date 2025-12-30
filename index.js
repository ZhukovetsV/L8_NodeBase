const os = require('os');

function getOSInfo() {
  if (process.env.MODE !== 'admin') {
    console.log('Доступ запрещен. Требуется режим admin.');
    return;
  }

  console.log('Платформа:', os.platform());
  console.log('Архитектура:', os.arch());
  console.log('Версия:', os.release());
  console.log('Имя хоста:', os.hostname());
  console.log('Общая память:', (os.totalmem() / 1024 / 1024 / 1024).toFixed(2) + ' GB');
  console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2) + ' GB');
  console.log('Время работы:', (os.uptime() / 3600).toFixed(2) + ' часов');
  console.log('Количество ядер CPU:', os.cpus().length);
  console.log('Домашняя директория:', os.homedir());
  
  const interfaces = os.networkInterfaces();
  Object.keys(interfaces).forEach(ifaceName => {
    interfaces[ifaceName].forEach(iface => {
      if (iface.family === 'IPv4' && !iface.internal) {
        console.log(`Сетевой интерфейс ${ifaceName}: ${iface.address}`);
      }
    });
  });
}

function checkFreeMemory() {
  const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
  console.log('Свободная память:', freeMemoryGB.toFixed(2) + ' GB');
  
  if (freeMemoryGB > 4) {
    console.log('Свободной памяти больше 4GB');
    return true;
  } else {
    console.log('Свободной памяти меньше 4GB');
    return false;
  }
}

module.exports = {
  getOSInfo,
  checkFreeMemory
};