const Contact = require("../../models/contactModel");

// ✅ Create a new contact message (Public)
exports.submitContactForm = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!email || !message) {
      return res
        .status(400)
        .json({ message: "Email and message are required" });
    }

    const newContact = new Contact({ name, email, phone, subject, message });
    await newContact.save();

    res
      .status(201)
      .json({ message: "Your message has been received", contact: newContact });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to submit contact form", error: err.message });
  }
};

// ✅ Admin: Get all contact messages
exports.getAllContacts = async (req, res) => {
  try {
    if (req.userRole !== "admin" && req.userRole !== "support") {
      return res.status(403).json({ message: "Access denied" });
    }

    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch contact messages",
      error: err.message,
    });
  }
};

// ✅ Admin: Update contact status
exports.updateContactStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ["new", "in_progress", "resolved"];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const contact = await Contact.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Message not found" });

    contact.status = status;
    await contact.save();

    res.json({ message: "Contact status updated", contact });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Failed to update contact status", error: err.message });
  }
};

// ✅ Admin: Delete a contact message
exports.deleteContact = async (req, res) => {
  try {
    if (req.userRole !== "admin") {
      return res.status(403).json({ message: "Access denied" });
    }

    const deleted = await Contact.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Message not found" });

    res.json({ message: "Contact message deleted" });
  } catch (err) {
    res.status(500).json({
      message: "Failed to delete contact message",
      error: err.message,
    });
  }
};
