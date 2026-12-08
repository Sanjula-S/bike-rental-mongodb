# Bike Rental Management System (MongoDB)

A MongoDB mini project built for an NPTEL course. It models a bike rental shop that rents bikes and offers free trial rides, and answers business questions using queries, aggregation pipelines, `$lookup` joins and indexing.

**Tech:** MongoDB 9, mongosh, MongoDB Compass

## Database design

Database: `bike_rental_db`, with three collections linked by references.

| Collection | Fields |
|---|---|
| `bikes` | `_id`, `name`, `category`, `brand`, `dailyRate`, `status` (Available / Rented) |
| `customers` | `_id`, `name`, `phone`, `city` |
| `rentals` | `_id`, `bikeId` → bikes, `customerId` → customers, `rentalDate`, `days`, `amount`, `type` (Paid / Free Trial) |

**Why references instead of embedding?** Each bike and customer is stored once and rentals hold only their ids. Embedding would copy bike and customer details into every rental, and the copies could drift out of sync when a rate or city changes.

## How to run

1. Install MongoDB Community Server and mongosh.
2. Clone this repo and run the scripts in order:

```bash
mongosh "mongodb://localhost:27017/bike_rental_db" scripts/01_seed.js
mongosh "mongodb://localhost:27017/bike_rental_db" scripts/02_queries.js
mongosh "mongodb://localhost:27017/bike_rental_db" scripts/03_updates_delete.js
mongosh "mongodb://localhost:27017/bike_rental_db" scripts/04_aggregations.js
mongosh "mongodb://localhost:27017/bike_rental_db" scripts/05_indexes.js
```

`01_seed.js` drops and recreates the database, so it is safe to re-run.

## What is covered

| Script | Content |
|---|---|
| `01_seed.js` | 10 bikes, 5 customers, 5 rentals; marks rented bikes |
| `02_queries.js` | 5 queries using `$gt`, `$in`, `$regex` |
| `03_updates_delete.js` | 2 updates and a guarded delete (only Available bikes) |
| `04_aggregations.js` | bikes per category, revenue per category (`$match`, `$lookup`, `$unwind`, `$group`), total revenue, 3-collection join |
| `05_indexes.js` | index on `category`, COLLSCAN vs IXSCAN with `explain("executionStats")` |

## Results

- Paid revenue: Mountain ₹4,100, Electric ₹1,800, City ₹600. Total ₹6,500 from 4 paid rentals. The free trial (₹0) is excluded by `$match`.
- Index comparison on `{ category: "City" }`: documents examined dropped from 9 (COLLSCAN) to 2 (IXSCAN). On a collection this small the index does not make the query faster; the benefit appears with large data.

## Screenshots

Add Compass screenshots of the three collections and the `explain()` output in a `docs/` folder.
