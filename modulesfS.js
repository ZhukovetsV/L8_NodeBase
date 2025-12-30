const fs = require('fs').promises;
const fsSync = require('fs');
const path = require('path');

async function writeFileAsync(filePath, data) {
  try {
    await fs.writeFile(filePath, data, 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

async function readFileAsync(filePath) {
  try {
    return await fs.readFile(filePath, 'utf8');
  } catch (error) {
    return null;
  }
}

async function updateFileAsync(filePath, newData) {
  try {
    await fs.writeFile(filePath, newData, 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

async function clearFileAsync(filePath) {
  try {
    await fs.writeFile(filePath, '', 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

async function cleanFileAsync(filePath) {
  try {
    let data = await fs.readFile(filePath, 'utf8');
    let cleanedData = data.replace(/\d/g, '').toLowerCase();
    await fs.writeFile(filePath, cleanedData, 'utf8');
    return cleanedData;
  } catch (error) {
    return null;
  }
}

async function copyFileAsync(sourcePath, destPath) {
  try {
    const data = await fs.readFile(sourcePath, 'utf8');
    await fs.writeFile(destPath, data, 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

async function createDirectoryAsync(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
    return true;
  } catch (error) {
    return false;
  }
}

async function removeDirectoryAsync(dirPath) {
  try {
    await fs.rm(dirPath, { recursive: true, force: true });
    return true;
  } catch (error) {
    return false;
  }
}

async function getAllFilesAsync(dirPath = '.') {
  try {
    const files = [];
    const items = await fs.readdir(dirPath, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(dirPath, item.name);
      
      if (item.isDirectory()) {
        if (!item.name.startsWith('.') && item.name !== 'node_modules') {
          const subFiles = await getAllFilesAsync(fullPath);
          files.push(...subFiles);
        }
      } else {
        if (!item.name.startsWith('.') && !item.name.endsWith('.log')) {
          files.push(fullPath);
        }
      }
    }
    
    return files;
  } catch (error) {
    return [];
  }
}

async function cleanProjectAsync() {
  try {
    const files = await getAllFilesAsync();
    
    for (const file of files) {
      if (!file.includes('node_modules') && !file.includes('.git')) {
        await fs.unlink(file);
      }
    }
    
    const directories = await fs.readdir('.', { withFileTypes: true });
    for (const dir of directories) {
      if (dir.isDirectory() && !dir.name.startsWith('.') && 
          dir.name !== 'node_modules' && dir.name !== '.git') {
        await fs.rm(dir.name, { recursive: true, force: true });
      }
    }
    
    return true;
  } catch (error) {
    return false;
  }
}

function writeFileSync(filePath, data) {
  try {
    fsSync.writeFileSync(filePath, data, 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

function readFileSync(filePath) {
  try {
    return fsSync.readFileSync(filePath, 'utf8');
  } catch (error) {
    return null;
  }
}

function updateFileSync(filePath, newData) {
  try {
    fsSync.writeFileSync(filePath, newData, 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

function clearFileSync(filePath) {
  try {
    fsSync.writeFileSync(filePath, '', 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

function cleanFileSync(filePath) {
  try {
    let data = fsSync.readFileSync(filePath, 'utf8');
    let cleanedData = data.replace(/\d/g, '').toLowerCase();
    fsSync.writeFileSync(filePath, cleanedData, 'utf8');
    return cleanedData;
  } catch (error) {
    return null;
  }
}

function copyFileSync(sourcePath, destPath) {
  try {
    const data = fsSync.readFileSync(sourcePath, 'utf8');
    fsSync.writeFileSync(destPath, data, 'utf8');
    return true;
  } catch (error) {
    return false;
  }
}

function createDirectorySync(dirPath) {
  try {
    fsSync.mkdirSync(dirPath, { recursive: true });
    return true;
  } catch (error) {
    return false;
  }
}

function removeDirectorySync(dirPath) {
  try {
    fsSync.rmSync(dirPath, { recursive: true, force: true });
    return true;
  } catch (error) {
    return false;
  }
}

function getAllFilesSync(dirPath = '.') {
  const files = [];
  
  try {
    const items = fsSync.readdirSync(dirPath, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(dirPath, item.name);
      
      if (item.isDirectory()) {
        if (!item.name.startsWith('.') && item.name !== 'node_modules') {
          const subFiles = getAllFilesSync(fullPath);
          files.push(...subFiles);
        }
      } else {
        if (!item.name.startsWith('.') && !item.name.endsWith('.log')) {
          files.push(fullPath);
        }
      }
    }
  } catch (error) {
  }
  
  return files;
}

function cleanProjectSync() {
  try {
    const files = getAllFilesSync();
    
    for (const file of files) {
      if (!file.includes('node_modules') && !file.includes('.git')) {
        fsSync.unlinkSync(file);
      }
    }
    
    const directories = fsSync.readdirSync('.', { withFileTypes: true });
    for (const dir of directories) {
      if (dir.isDirectory() && !dir.name.startsWith('.') && 
          dir.name !== 'node_modules' && dir.name !== '.git') {
        fsSync.rmSync(dir.name, { recursive: true, force: true });
      }
    }
    
    return true;
  } catch (error) {
    return false;
  }
}

module.exports = {
  writeFileAsync,
  readFileAsync,
  updateFileAsync,
  clearFileAsync,
  cleanFileAsync,
  copyFileAsync,
  createDirectoryAsync,
  removeDirectoryAsync,
  getAllFilesAsync,
  cleanProjectAsync,
  
  writeFileSync,
  readFileSync,
  updateFileSync,
  clearFileSync,
  cleanFileSync,
  copyFileSync,
  createDirectorySync,
  removeDirectorySync,
  getAllFilesSync,
  cleanProjectSync
};