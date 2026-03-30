let wordObjects = [
  { word: "Join" },
  { word: "come" },
  { word: "yes" },
  { word: "Classs" },
  { word: "over" },
  { word: "Rad5" },
  { word: "mathsG" },
  { word: "statistics" },
];

function printWords(words) {
  let startWithVowelCount = null;
  for (i of words) {
    if (i.word.length > 4) {
      console.log(i.word.toUpperCase());
    }
    if (
      i.word[0].toLowerCase() == "a" ||
      i.word[0].toLowerCase() == "e" ||
      i.word[0].toLowerCase() == "i" ||
      i.word[0].toLowerCase() == "o" ||
      i.word[0].toLowerCase() == "u"
    ) {
      startWithVowelCount += 1;
    }
  }
  console.log(`Starts With Vowel: ${startWithVowelCount}`);
}

printWords(wordObjects);
