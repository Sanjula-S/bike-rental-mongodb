// Two updates and one guarded delete.
// Run: mongosh "mongodb://localhost:27017/bike_rental_db" scripts/03_updates_delete.js

// Update 1: raise Falcon's daily rate
db.bikes.updateOne({ _id: "B003" }, { $set: { dailyRate: 750 } });
printjson(db.bikes.findOne({ _id: "B003" }));

// Update 2: Arun moves city
db.customers.updateOne({ _id: "C001" }, { $set: { city: "Pune" } });
printjson(db.customers.findOne({ _id: "C001" }));

// Delete: only an Available bike can be removed
print("Before delete: " + db.bikes.countDocuments());
printjson(db.bikes.deleteOne({ _id: "B010", status: "Available" }));
print("After delete:  " + db.bikes.countDocuments());   // 9
