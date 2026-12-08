// Index on category and COLLSCAN vs IXSCAN comparison.
// Run: mongosh "mongodb://localhost:27017/bike_rental_db" scripts/05_indexes.js

function summary(label, plan) {
  const s = plan.executionStats;
  let stage = plan.queryPlanner.winningPlan;
  while (stage.inputStage) stage = stage.inputStage;
  print(label + " -> stage: " + stage.stage +
        ", docsExamined: " + s.totalDocsExamined +
        ", keysExamined: " + s.totalKeysExamined +
        ", timeMs: " + s.executionTimeMillis);
}

try { db.bikes.dropIndex("category_1"); } catch (e) { /* index not created yet */ }

summary("Before index",
  db.bikes.find({ category: "City" }).explain("executionStats"));

db.bikes.createIndex({ category: 1 });

// hint() forces the index because the collection is tiny
summary("After index ",
  db.bikes.find({ category: "City" }).hint({ category: 1 }).explain("executionStats"));

printjson(db.bikes.getIndexes());
