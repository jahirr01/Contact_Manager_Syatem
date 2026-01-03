const Contact = require('../models/Contact');

// GET all contacts (supports search, sort, pagination)
exports.getContacts = async (req, res) => {
  const userId = req.user._id;
  const { q, sort = 'desc', page = 1, limit = 10 } = req.query;
  const query = { user: userId };
  if (q) {
    const regex = new RegExp(q, 'i');
    query.$or = [{ name: regex }, { email: regex }, { phone: regex }];
  }
  const skip = (Number(page) - 1) * Number(limit);
  const contacts = await Contact.find(query)
    .sort({ createdAt: sort === 'asc' ? 1 : -1 })
    .skip(skip)
    .limit(Number(limit));
  const total = await Contact.countDocuments(query);
  res.json({ contacts, total, page: Number(page), limit: Number(limit) });
};

// CREATE contact
exports.createContact = async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !phone) return res.status(400).json({ message: 'Name and phone are required' });
  const contact = await Contact.create({ user: req.user._id, name, email, phone, avatar: req.body.avatar });
  res.status(201).json(contact);
};

// UPDATE contact
exports.updateContact = async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  if (String(contact.user) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  Object.assign(contact, req.body);
  await contact.save();
  res.json(contact);
};

// DELETE contact
exports.deleteContact = async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  if (String(contact.user) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  await contact.remove();
  res.json({ message: 'Contact removed' });
};

// UPLOAD avatar for contact
exports.uploadAvatar = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
  const contact = await Contact.findById(req.params.id);
  if (!contact) return res.status(404).json({ message: 'Contact not found' });
  if (String(contact.user) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' });
  contact.avatar = `/uploads/${req.file.filename}`;
  await contact.save();
  res.json({ avatar: contact.avatar });
};
