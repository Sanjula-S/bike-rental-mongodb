// Aggregations and the three-collection join.
// Run after 03_updates_delete.js:
// mongosh "mongodb://localhost:27017/bike_rental_db" scripts/04_aggregations.js

print("Bikes per category");
printjson(db.bikes.aggregate([
  { $group: { _id: "$category", totalBikes: { $sum: 1 } } },
  { $sort: { totalBikes: -1, _id: 1 } }
]).toArray());

print("Revenue per category (paid rentals only)");
printjson(db.rentals.aggregate([
  { $match: { type: "Paid" } },
  { $lookup: { from: "bikes", localField: "bikeId", foreignField: "_id", as: "bikeDetails" } },
  { $unwind: "$bikeDetails" },
  { $group: { _id: "$bikeDetails.category", totalRevenue: { $sum: "$amount" }, totalRentals: { $sum: 1 } } },
  { $sort: { totalRevenue: -1 } }
]).toArray());

print("Total revenue from paid rentals");
printjson(db.rentals.aggregate([
  { $match: { type: "Paid" } },
  { $group: { _id: null, totalRevenue: { $sum: "$amount" }, totalRentals: { $sum: 1 } } }
]).toArray());

print("Who rented which bike");
printjson(db.rentals.aggregate([
  { $lookup: { from: "customers", localField: "customerId", foreignField: "_id", as: "customerDetails" } },
  { $lookup: { from: "bikes", localField: "bikeId", foreignField: "_id", as: "bikeDetails" } },
  { $unwind: "$customerDetails" },
  { $unwind: "$bikeDetails" },
  { $project: {
      _id: 0,
      customerName: "$customerDetails.name",
      customerCity: "$customerDetails.city",
      bikeName: "$bikeDetails.name",
      category: "$bikeDetails.category",
      rentalType: "$type",
      amount: 1
  } }
]).toArray());
