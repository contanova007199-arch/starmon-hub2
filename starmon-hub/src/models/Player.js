const mongoose = require('mongoose');

const PlayerSchema = new mongoose.Schema({
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    username: { type: String, required: true },
    uniqueId: { type: String, unique: true }, // Ex: VUL-123456
    origin: { type: String, required: true },
    credits: { type: Number, default: 500 },
    diamonds: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Player', PlayerSchema);