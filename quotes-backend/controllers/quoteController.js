const Quote = require("../models/Quote");


// CREATE QUOTE
exports.createQuote = async (req, res) => {
  try {

    const { text, author } = req.body;

    const quote = new Quote({
      text,
      author,
      user: req.user.userId
    });

    await quote.save();

    res.status(201).json(quote);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};


// GET ALL QUOTES
exports.getQuotes = async (req, res) => {
  try {

    const quotes = await Quote.find()
      .populate("user", "email");

    res.json(quotes);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};


// UPDATE QUOTE
exports.updateQuote = async (req, res) => {
  try {

    const quote = await Quote.findById(req.params.id);

    if (!quote) {
      return res.status(404).json({
        message: "Quote not found"
      });
    }

    // Ownership check
    if (quote.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    quote.text = req.body.text || quote.text;
    quote.author = req.body.author || quote.author;

    await quote.save();

    res.json(quote);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};


// DELETE QUOTE
exports.deleteQuote = async (req, res) => {
  try {

    const quote = await Quote.findById(req.params.id);

    if (!quote) {
      return res.status(404).json({
        message: "Quote not found"
      });
    }

    // Ownership check
    if (quote.user.toString() !== req.user.userId) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    await quote.deleteOne();

    res.json({
      message: "Quote deleted successfully"
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }
};