const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  createQuote,
  getQuotes,
  updateQuote,
  deleteQuote
} = require("../controllers/quoteController");


// CREATE QUOTE
router.post("/", auth, createQuote);


// GET ALL QUOTES
router.get("/", getQuotes);


// UPDATE QUOTE
router.put("/:id", auth, updateQuote);


// DELETE QUOTE
router.delete("/:id", auth, deleteQuote);


module.exports = router;