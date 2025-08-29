const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// Add item to cart
router.post('/add', async (req, res) => {
  const { userId, item } = req.body;
  let cart = await Cart.findOne({ userId });
  if (!cart) { cart = new Cart({ userId, items: [item] }); }
  else { cart.items.push(item); }
  await cart.save();
  res.json(cart);
});

// Get cart
router.get('/:userId', async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  res.json(cart);
});

module.exports = router;
