// backend/models/Product.js

// 1. On importe mongoose pour pouvoir utiliser ses fonctionnalités
const mongoose = require("mongoose");

// 2. On définit le "Schéma", c'est-à-dire le plan ou la structure de nos données pour un produit.
const productSchema = new mongoose.Schema(
  {
    // Chaque champ est un objet qui définit son type et ses règles (validations).
    name: {
      type: String,
      // 'required' rend le champ obligatoire. La syntaxe [true, 'message'] est une bonne pratique pour des erreurs claires.
      required: [true, "Please add a name"],
      // 'trim' supprime automatiquement les espaces inutiles au début et à la fin. "  Mon Produit  " -> "Mon Produit"
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "Please add a price"],
    },
    description: {
      type: String,
      required: [true, "Please add a description"],
      trim: true,
    },
    image: {
      // On ne stocke que le chemin vers l'image, pas l'image elle-même.
      type: String,
      required: [true, "Please add an image"],
    },
    stock: {
      type: Number,
      required: true, // Même si on a une valeur par défaut, il est bon de le marquer comme requis.
      // 'default' assigne une valeur si aucune n'est fournie lors de la création du produit.
      default: 0,
    },
  },
  {
    // 3. L'option 'timestamps' demande à Mongoose d'ajouter automatiquement deux champs :
    //    - createdAt : la date et l'heure de création du document
    //    - updatedAt : la date et l'heure de la dernière mise à jour
    timestamps: true,
  }
);

// 4. On crée le "Modèle" à partir du Schéma. Le modèle est l'outil que l'on va utiliser
//    dans notre code pour interagir avec la collection "products" dans la base de données.
//    Mongoose nomme automatiquement la collection au pluriel et en minuscules ("product" -> "products").
const Product = mongoose.model("Product", productSchema);

// 5. On exporte le modèle pour pouvoir l'importer et l'utiliser dans d'autres fichiers (routes, etc.).
module.exports = Product;
