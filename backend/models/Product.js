const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true, 
      trim: true 
    },

    // mô tả sản phẩm
    content: {
      type: String,
      trim: true,
      default: ""
    },

    slug: { 
      type: String, 
      unique: true 
    },

    status: { 
      type: Boolean, 
      default: true 
    },

    isDeleted: {
      type: Boolean,
      default: false
    },

    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Member',
      required: true
    }
  },
  { timestamps: true }
);

productSchema.pre('save', function () {
  if (!this.isModified('name')) return;

  this.slug = slugify(this.name, { lower: true, strict: true });
});

module.exports = mongoose.model('Product', productSchema);