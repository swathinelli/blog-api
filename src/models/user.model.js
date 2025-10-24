const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  name: { type: String, lowercase: true, },
  email: {
    type: String, lowercase: true ,unique: true,
    // Regexp to validate emails with more strict rules as added in tests/users.js which also conforms mostly with RFC2822 guide lines
    match: [/^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/, 'Please enter a valid email'],
  },
  password: { type: String },
  mobile_number: { type: String },
  active: { type: Boolean, default: true },
  role: { type: mongoose.Schema.Types.ObjectId, index: true, ref: "user_role" },
  profile_picture: { type: String },
  registeredOn: { type: Date, default: Date.now },
  createdBy: { type: mongoose.Schema.Types.ObjectId, index: true, ref: "user" },


}, {
  versionKey: false
});

module.exports = mongoose.model('user', UserSchema);
