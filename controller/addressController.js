const Address = require("../models/addressModel");

exports.getUserAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ user: req.user._id });
    res.json(addresses);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch addresses" });
  }
};

exports.addAddress = async (req, res) => {
  try {
    console.log("Received address:", req.body);

    if (req.body.isDefault) {
      await Address.updateMany({ user: req.user._id }, { isDefault: false });
    }

    const address = new Address({
      ...req.body,
      user: req.user.id,
      email: req.user.email,
    });

    const saved = await address.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error("❌ Failed to add address:", err.message);
    res.status(400).json({ message: err.message });
  }
};

exports.updateAddress = async (req, res) => {
  try {
    const address = await Address.findOne({
      _id: req.params.id,
      user: req.user._id,
      email: req.user.email,
    });
    if (!address) return res.status(404).json({ message: "Address not found" });

    if (req.body.isDefault) {
      await Address.updateMany({ user: req.user._id }, { isDefault: false });
    }

    Object.assign(address, req.body);
    const updated = await address.save();
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating address" });
  }
};

exports.deleteAddress = async (req, res) => {
  try {
    const deleted = await Address.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
      email: req.user.email,
    });
    if (!deleted) return res.status(404).json({ message: "Address not found" });

    res.json({ message: "Address removed" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting address" });
  }
};
