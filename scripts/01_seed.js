// Creates bike_rental_db from scratch and inserts sample data.
// Run: mongosh "mongodb://localhost:27017/bike_rental_db" scripts/01_seed.js

db.dropDatabase();   // start clean so the script can be re-run

db.bikes.insertMany([
  { _id: "B001", name: "Thunder", category: "Mountain", brand: "Hero",     dailyRate: 500,  status: "Available" },
  { _id: "B002", name: "Breeze",  category: "City",     brand: "Hercules", dailyRate: 300,  status: "Available" },
  { _id: "B003", name: "Falcon",  category: "Road",     brand: "Firefox",  dailyRate: 700,  status: "Available" },
  { _id: "B004", name: "Spark",   category: "Electric", brand: "EMotorad", dailyRate: 900,  status: "Available" },
  { _id: "B005", name: "Rider",   category: "Mountain", brand: "Giant",    dailyRate: 650,  status: "Available" },
  { _id: "B006", name: "Cruiser", category: "City",     brand: "Btwin",    dailyRate: 350,  status: "Available" },
  { _id: "B007", name: "Zippy",   category: "Kids",     brand: "Hero",     dailyRate: 150,  status: "Available" },
  { _id: "B008", name: "Blaze",   category: "Road",     brand: "Trek",     dailyRate: 800,  status: "Available" },
  { _id: "B009", name: "Comet",   category: "Electric", brand: "EMotorad", dailyRate: 1000, status: "Available" },
  { _id: "B010", name: "Pedal",   category: "City",     brand: "Hercules", dailyRate: 250,  status: "Available" }
]);

db.customers.insertMany([
  { _id: "C001", name: "Arun",   phone: "9876501001", city: "Kochi" },
  { _id: "C002", name: "Meera",  phone: "9876501002", city: "Trivandrum" },
  { _id: "C003", name: "Vishnu", phone: "9876501003", city: "Bangalore" },
  { _id: "C004", name: "Anjali", phone: "9876501004", city: "Chennai" },
  { _id: "C005", name: "Nikhil", phone: "9876501005", city: "Kochi" }
]);

// R003 is a Free Trial, so its amount is 0
db.rentals.insertMany([
  { _id: "R001", bikeId: "B001", customerId: "C001", rentalDate: new Date("2026-12-01"), days: 3, amount: 1500, type: "Paid" },
  { _id: "R002", bikeId: "B002", customerId: "C002", rentalDate: new Date("2026-12-02"), days: 2, amount: 600,  type: "Paid" },
  { _id: "R003", bikeId: "B007", customerId: "C003", rentalDate: new Date("2026-12-03"), days: 1, amount: 0,    type: "Free Trial" },
  { _id: "R004", bikeId: "B004", customerId: "C004", rentalDate: new Date("2026-12-04"), days: 2, amount: 1800, type: "Paid" },
  { _id: "R005", bikeId: "B005", customerId: "C001", rentalDate: new Date("2026-12-05"), days: 4, amount: 2600, type: "Paid" }
]);

// Mark the rented bikes
db.bikes.updateMany(
  { _id: { $in: ["B001", "B002", "B004", "B005", "B007"] } },
  { $set: { status: "Rented" } }
);

print("bikes:     " + db.bikes.countDocuments());      // 10
print("customers: " + db.customers.countDocuments());  // 5
print("rentals:   " + db.rentals.countDocuments());    // 5
print("Available: " + db.bikes.countDocuments({ status: "Available" }));  // 5
print("Rented:    " + db.bikes.countDocuments({ status: "Rented" }));     // 5
