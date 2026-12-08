// Five queries using $gt, $in and $regex.
// Run: mongosh "mongodb://localhost:27017/bike_rental_db" scripts/02_queries.js

print("Q1. Available bikes");
printjson(db.bikes.find({ status: "Available" }).toArray());

print("Q2. Mountain bikes");
printjson(db.bikes.find({ category: "Mountain" }).toArray());

print("Q3. Daily rate greater than 500 ($gt)");
printjson(db.bikes.find({ dailyRate: { $gt: 500 } }).toArray());

print("Q4. Mountain or Electric ($in)");
printjson(db.bikes.find({ category: { $in: ["Mountain", "Electric"] } }).toArray());

print("Q5. Name starts with B, case-insensitive ($regex)");
printjson(db.bikes.find({ name: { $regex: "^B", $options: "i" } }).toArray());
