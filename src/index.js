const { open } = require('node:fs/promises');
const { createInterface } = require('node:readline');
const { resolve } = require('node:path');
const { inputFile, outputFile, minAge, cityFilter } = require('./config');
const { matchesFilter } = require('./utils/csv');

async function main() {
  if (!inputFile || !outputFile || !Number.isFinite(minAge) || !cityFilter) {
    throw new Error('Проверьте настройки в .env');
  }
  if (resolve(inputFile) === resolve(outputFile)) {
    throw new Error('Входной и выходной файлы должны отличаться');
  }

  const input = await open(inputFile, 'r');
  let output;
  let processed = 0;
  let passed = 0;
  let isHeader = true;

  try {
    output = await open(outputFile, 'w');
    const lines = createInterface({
      input: input.createReadStream({ autoClose: false }),
      crlfDelay: Infinity
    });

    for await (const line of lines) {
      if (isHeader) {
        await output.write(line + '\n');
        isHeader = false;
        continue;
      }

      if (!line.trim()) continue;
      processed++;
      if (matchesFilter(line, minAge, cityFilter)) {
        await output.write(line + '\n');
        passed++;
      }
    }
  } finally {
    await input.close();
    await output?.close();
  }

  console.log('Обработано строк:', processed);
  console.log('Прошло фильтр:', passed);
}

main().catch(error => {
  if (error.code === 'ENOENT' && error.path === inputFile) {
    console.error('Входной файл не найден:', inputFile);
  } else {
    console.error('Ошибка:', error.message);
  }
  process.exitCode = 1;
});
