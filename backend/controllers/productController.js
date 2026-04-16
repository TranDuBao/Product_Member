const Product = require("../models/Product");

/* ========= PUBLIC ========= */

// Lấy danh sách product đang hoạt động (public)
exports.getProductsPublic = async (req, res) => {
  try {
    const products = await Product.find({ status: true, isDeleted: { $ne: true } })
      .populate("created_by", "username")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error("LỖI GET PUBLIC:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy chi tiết 1 product
exports.getProductPublic = async (req, res) => {
  try {
    const product = await Product.findOne({
      _id: req.params.id,
      status: true,
      isDeleted: { $ne: true },
    })
      .select("-status -__v")
      .populate("created_by", "username");

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy" });
    }

    res.json(product);
  } catch (error) {
    console.error("LỖI GET ONE PUBLIC:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

/* ========= PRIVATE ========= */

// Lấy tất cả product chưa xóa
exports.getProductsPrivate = async (req, res) => {
  try {
    const products = await Product.find({ isDeleted: { $ne: true } })
      .populate("created_by", "username")
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    console.error("LỖI GET PRIVATE:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy sản phẩm trong thùng rác (isDeleted = true)
exports.getProductsTrash = async (req, res) => {
  try {
    const products = await Product.find({ isDeleted: true })
      .populate("created_by", "username")
      .sort({ updatedAt: -1 });
    res.json(products);
  } catch (error) {
    console.error("LỖI GET TRASH:", error);
    res.status(500).json({ message: "Lỗi server" });
  }
};

/* ===== CREATE ===== */

exports.createProduct = async (req, res) => {
  try {
    const { name, content } = req.body;

    const product = await Product.create({
      name,
      content,
      status: true,
      created_by: req.user._id,
    });

    res.status(201).json({
      message: "Tạo product thành công",
      product,
    });
  } catch (error) {
    console.error("LỖI CREATE:", error);
    res.status(500).json({
      message: "Tạo product thất bại",
      error: error.message,
    });
  }
};

/* ===== UPDATE ===== */

exports.updateProduct = async (req, res) => {
  try {
    const { name, content, status } = req.body;

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy product" });
    }

    if (product.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Không có quyền sửa" });
    }

    product.name = name ?? product.name;
    product.content = content ?? product.content;
    product.status = status ?? product.status;

    await product.save();

    res.json({
      message: "Cập nhật thành công",
      product,
    });
  } catch (error) {
    console.error("LỖI UPDATE:", error);
    res.status(500).json({ message: "Cập nhật thất bại" });
  }
};

/* ===== TOGGLE STATUS ===== */

exports.toggleProductStatus = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy product" });
    }

    if (product.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "Không có quyền thay đổi trạng thái",
      });
    }

    product.status = !product.status;

    await product.save();

    res.json({
      message: product.status ? "Đã hiện product" : "Đã ẩn product",
      product,
    });
  } catch (error) {
    console.error("LỖI TOGGLE:", error);
    res.status(500).json({
      message: "Cập nhật trạng thái thất bại",
    });
  }
};

/* ===== SOFT DELETE ===== */

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy product" });
    }

    if (product.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Không có quyền xóa" });
    }

    product.isDeleted = true;
    await product.save();

    res.json({ message: "Đã chuyển vào thùng rác" });
  } catch (error) {
    console.error("LỖI DELETE:", error);
    res.status(500).json({ message: "Xóa thất bại" });
  }
};

/* ===== RESTORE ===== */

exports.restoreProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: "Không tìm thấy product" });
    }

    if (product.created_by.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Không có quyền khôi phục" });
    }

    product.isDeleted = false;
    await product.save();

    res.json({ message: "Khôi phục thành công", product });
  } catch (error) {
    console.error("LỖI RESTORE:", error);
    res.status(500).json({ message: "Khôi phục thất bại" });
  }
};