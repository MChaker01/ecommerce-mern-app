const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("./models/Product");
const products = require("./data/products");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    console.log("✅ MongoDB connected successfully for seeding.");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1);
  }
};

async function importData() {
  try {
    await Product.deleteMany();
    console.log("Data Destroyed...");

    await Product.insertMany(products);
    console.log("✅ Data Imported Successfully!");

    process.exit();
  } catch (error) {
    console.error("❌ Error with data import:", error);
    process.exit(1);
  }
}

async function destroyData() {
  try {
    await Product.deleteMany();
    console.log("✅ Data Destroyed Successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error with data destruction:", error);
    process.exit(1);
  }
}

// --- Logique pour exécuter la bonne fonction via la ligne de commande ---
const runSeeder = async () => {
  // on se connecte à la BDD
  await connectDB();

  // process.argv est un tableau qui contient les arguments de la ligne de commande.
  // `node seeder.js -d` -> process.argv[2] sera '-d'

  if (process.argv[2] === "-d") {
    // Si l'argument est '-d', on appelle la fonction de destruction
    await destroyData();
  } else {
    await importData();
  }
};

runSeeder();

// node seeder.js to call importData();
// node seeder.js -d to call destroyData();
