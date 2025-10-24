const mongoose = require("mongoose")

let categorySchema = new mongoose.Schema({
    parent: { type: mongoose.Schema.Types.ObjectId, ref: "blog_category" },
    name: { type: String, required: true, trim: true },
    cat_slug: { type: String, index: true },
    type: { type: String, required: true, lowercase: true, enum: ["category", "subcategory"], trim: true },
    featured: { type: Boolean, default: false },
    createdBy: { type: mongoose.Schema.Types.ObjectId },
    image: { type: String },
    position: { type: Number, default: 0 },
    deleted: { type: Boolean, default: false },
    deletedAt: { type: Date },
    is_active: { type: Boolean, default: true }
})

module.exports = mongoose.model('blog_category',categorySchema)