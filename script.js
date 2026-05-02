// competitors-data
const competitors = [
  {
    name: "Amina",
    booksTitle: ["Deep work", "Atomic Habits", "Clean code"],
    totalPages: [250, 300, 464],
    pagesRead: [250, 100, 200],
  },
  {
    name: "Salma",
    booksTitle: ["The Alchemist", "Atomic Habits", "Rich Dad Poor Dad"],
    totalPages: [208, 300, 464],
    pagesRead: [180, 150, 100],
  },
  {
    name: "Mina",
    booksTitle: [
      "Think and Grow Rich",
      "The 7 Habits of Highly Effective People",
      "Clean code",
    ],
    totalPages: [320, 381, 464],
    pagesRead: [300, 280, 300],
  },
  {
    name: "Tamana",
    booksTitle: ["Start With Why", "The Psychology of Money", "Zero to One"],
    totalPages: [256, 256, 224],
    pagesRead: [220, 120, 160],
  },
];
for (let i = 0; i < competitors.length; i++) {
  let competitor = competitors[i];
  const { name, booksTitle, totalPages, pagesRead } = competitor;
  console.log(`👤 Name: ${name}`);
  console.log(`📚 Books: ${booksTitle.join(", ")}`);
  console.log(`📖 Total Pages: ${totalPages.join(", ")}`);
  console.log(`✅ Pages Read: ${pagesRead.join(", ")}`);
  console.log("-----------------------------");
}
/* calculate-Progress */
function calculateProgress(pagesRead, totalPages) {
  let progress = (pagesRead / totalPages) * 100;
  return progress;
}
console.log(`progress: ${calculateProgress(50, 100)}%`);
/* calculate-Total-PagesRead */
function calculateTotalPagesRead(pagesReadArray) {
  let total = 0;
  pagesReadArray.forEach((sum) => (total += sum));
  return total;
}
console.log("Total pages read:", calculateTotalPagesRead([220, 120, 160]));
/* calculate-Completion-Rate */
function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let total = 0;
  pagesReadArray.forEach((pagesRead, index) => {
    let progress = calculateProgress(pagesRead, totalPagesArray[index]);
    total += progress;
  });
  return Math.round(total / totalPagesArray.length);
}
console.log(
  "Completion Rate:",
  calculateCompletionRate([220, 120, 160], [256, 256, 224]),
);
/* award-Points */
function awardPoints(totalPages, completionRate) {
  return totalPages + completionRate * 2;
}
console.log("Final score:", awardPoints(500, 50));

/* Loop Through Competitors */
let scores = [];
for (let i = 0; i < competitors.length; i++) {
  let competitor = competitors[i];
  const { name, totalPages, pagesRead } = competitor;
  let totalReadPages = calculateTotalPagesRead(pagesRead);
  let completionRate = calculateCompletionRate(pagesRead, totalPages);
  let finalScore = awardPoints(totalReadPages, completionRate);
  scores.push({ name, score: finalScore });

  let title = "";
  if (totalReadPages >= 500) {
    title = "Reading Star";
  } else if (totalReadPages >= 250) {
    title = "Dedicated Reader";
  } else {
    title = "Rising Reader";
  }
  console.log(
    `${name}: ${totalReadPages} pages read, ${completionRate}% average completion, Final score: ${finalScore} Title: ${title}`,
  );
}
// finding-highest-Score
let highestScore = scores[0];
for(let i = 1; i < scores.length; i++){
  if(scores[i].score > highestScore.score){
    highestScore = scores[i];
  }
}
console.log(
  `🏆 Champion of the Reading Championship: ${highestScore.name} with ${highestScore.score} points!`
);