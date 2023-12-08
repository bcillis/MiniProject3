const fs = require('fs');
const { promisify } = require('util');

const readFileAsync = promisify(fs.readFile);
const writeFileAsync = promisify(fs.writeFile);

// Function to count words in a text
function countWords(text, categoryWords) {
    let count = 0;
    const words = text.toLowerCase().replace(/[^\w\s]|_/g, '').split(/\s+/);

    words.forEach(word => {
        categoryWords.forEach(categoryWord => {
            if (word.includes(categoryWord)) {
                count++;
            }
        });
    });

    return count;
}

// Read categories from words.json
async function getWordCategories() {
    try {
        const wordsJSON = await readFileAsync('words.json', 'utf8');
        const wordCategories = JSON.parse(wordsJSON);
        return wordCategories;
    } catch (err) {
        console.error('Error reading words.json:', err);
        return null;
    }
}

// Read the text file and count words
async function processTextFile(wordCategories) {
    try {
        const textFile = await readFileAsync('Optimism_and_your_health.txt', 'utf8');
        const wordCounts = {};

        Object.keys(wordCategories).forEach(category => {
            const categoryWords = wordCategories[category].map(word => word.toLowerCase());
            const count = countWords(textFile, categoryWords);
            wordCounts[category] = count;
        });

        return wordCounts;
    } catch (err) {
        console.error('Error reading text file:', err);
        return null;
    }
}

// Process files and write word counts to results.txt
async function processFiles() {
    try {
        const wordCategories = await getWordCategories();
        
        if (!wordCategories) {
            console.error('No word categories found.');
            return;
        }

        const wordCounts = await processTextFile(wordCategories);

        // Create output in the desired format
        const output = JSON.stringify(wordCounts, null, 2);

        // Write word counts to results.txt
        await writeFileAsync('result.txt', output);
        console.log('Word counts written to result.txt');
    } catch (err) {
        console.error('Error processing files:', err);
    }
}

// Call the function to start processing
processFiles();