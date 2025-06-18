exports.placeCODOrder = async (req, res) => {
  const { cartItems, user } = req.body;

  // Save the order in MongoDB with status = "Pending COD"
  const order = await Order.create({
    user,
    cartItems,
    paymentMethod: "COD",
    status: "Pending",
  });

  res.status(201).json({ message: "Order placed as COD", orderId: order._id });
};
