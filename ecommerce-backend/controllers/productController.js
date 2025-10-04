const Product = require("../models/Product");

// @desc    Récupérer tous les produits
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  try {
    // On attend de récupérer tous les documents de la collection 'products'
    const products = await Product.find({});
    // On renvoie la liste des produits en JSON
    res.json(products);
  } catch (error) {
    console.error("Error retrieving products:", error);
    // On informe le client qu'une erreur interne est survenue
    res.status(500).json({ message: "Server Error" });
  }
};

// @desc    Récupérer un seul produit par son ID
// @route   GET /api/products/:id
// @access  Public
const getProduct = async (req, res) => {
  try {
    // On attend de trouver le produit qui correspond à l'ID dans l'URL
    const product = await Product.findById(req.params.id);

    if (product) {
      // Si le produit est trouvé, on le renvoie en JSON
      return res.json(product);
    } else {
      // SI LE PRODUIT N'EST PAS TROUVÉ, c'est une information cruciale pour le client.
      // On utilise le statut 404 pour "Not Found".
      // Le 'return' est une sécurité pour s'assurer que le code s'arrête ici.
      return res.status(404).json({ message: "Product not found" });
    }
  } catch (error) {
    console.error("Error retrieving product:", error);
    // On renvoie une erreur 500 si quelque chose d'autre se passe (ex: l'ID est mal formé)
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  getProducts,
  getProduct,
};
