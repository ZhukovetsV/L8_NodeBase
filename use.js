const { loadData } = require('./modules/dataLoader');
const { sortStringsIgnoreSpaces } = require('./modules/stringSort');
const fsModule = require('./modules/fileSystem');

async function main() {
  console.log('=== ЗАГРУЗКА ДАННЫХ ИЗ JSONPLACEHOLDER ===');
  
  const usersData = await loadData('https://jsonplaceholder.typicode.com/users');
  
  if (usersData.error) {
    console.log('Ошибка загрузки данных:', usersData.error);
    return;
  }
  
  console.log('Данные успешно загружены');
  console.log('Количество пользователей:', usersData.data.length);
  
  const userNames = usersData.data.map(user => user.name);
  console.log('\nИмена пользователей до сортировки:');
  console.log(userNames);
  
  const sortedNames = sortStringsIgnoreSpaces(userNames);
  console.log('\nИмена пользователей после сортировки (без учёта пробелов):');
  console.log(sortedNames);
  
  const emails = usersData.data.map(user => user.email);
  console.log('\nEmail адреса пользователей:');
  console.log(emails);
  
  console.log('\n=== СОЗДАНИЕ ФАЙЛОВ И ПАПОК ===');
  
  const dirCreated = await fsModule.createDirectoryAsync('data/users');
  if (!dirCreated) {
    console.log('Ошибка создания папки data/users');
    return;
  }
  console.log('Папка data/users создана');
  
  const namesWritten = await fsModule.writeFileAsync('data/users/names.txt', sortedNames.join('\n'));
  if (!namesWritten) {
    console.log('Ошибка записи в names.txt');
    return;
  }
  console.log('Файл data/users/names.txt создан');
  
  const emailsWritten = await fsModule.writeFileAsync('data/users/emails.txt', emails.join('\n'));
  if (!emailsWritten) {
    console.log('Ошибка записи в emails.txt');
    return;
  }
  console.log('Файл data/users/emails.txt создан');
  
  console.log('\n=== ПРОВЕРКА СОЗДАННЫХ ФАЙЛОВ ===');
  
  const namesContent = await fsModule.readFileAsync('data/users/names.txt');
  console.log('Содержимое names.txt:');
  console.log(namesContent);
  
  const emailsContent = await fsModule.readFileAsync('data/users/emails.txt');
  console.log('\nСодержимое emails.txt:');
  console.log(emailsContent);
  
  console.log('\n=== ВСЕ ЗАДАНИЯ ВЫПОЛНЕНЫ ===');
}

main().catch(error => {
  console.error('Ошибка в основной функции:', error);
});