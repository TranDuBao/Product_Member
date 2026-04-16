const Member = require("../models/Member");
const mongoose = require("mongoose");
/* ========= PUBLIC ========= */

exports.getMembersPublic = async (req, res) => {
  try {
    const members = await Member.find({ status: true, isDeleted: { $ne: true } })
      .select("-password -status -__v");
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

exports.getMemberPublic = async (req, res) => {
  try {
    const member = await Member.findOne({
      _id: req.params.id,
      status: true,
      isDeleted: { $ne: true }
    }).select("-password -status -__v");

    if (!member)
      return res.status(404).json({ message: "Không tìm thấy" });

    res.json(member);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

/* ========= PRIVATE ========= */

exports.getMembersPrivate = async (req, res) => {
  try {
    const members = await Member.find({ isDeleted: { $ne: true } }).select("-password");
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

// Lấy members trong thùng rác (isDeleted = true)
exports.getMembersTrash = async (req, res) => {
  try {
    const members = await Member.find({ isDeleted: true }).select("-password");
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

exports.getMemberPrivate = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id)
      .select("-password");

    if (!member)
      return res.status(404).json({ message: "Không tìm thấy" });

    res.json(member);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server" });
  }
};

/* ========= CREATE ========= */

exports.createMember = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const normalizedUsername = username?.trim();
    const normalizedEmail = email?.trim().toLowerCase();

    if (!normalizedUsername || !normalizedEmail || !password) {
      return res.status(400).json({
        message: "Vui lòng nhập đầy đủ thông tin",
      });
    }

    const existingEmail = await Member.findOne({ email: normalizedEmail });
    if (existingEmail) {
      return res.status(400).json({
        message: "Email đã tồn tại",
      });
    }

    const existingUsername = await Member.findOne({ username: normalizedUsername });
    if (existingUsername) {
      return res.status(400).json({
        message: "Username đã tồn tại",
      });
    }

    const newMember = await Member.create({
      username: normalizedUsername,
      email: normalizedEmail,
      password,
      status: true,
    });

    const memberResponse = newMember.toObject();
    delete memberResponse.password;

    res.status(201).json(memberResponse);
  } catch (error) {
    if (error?.code === 11000) {
      const duplicateFields = Object.keys(error.keyValue || error.keyPattern || {});

      if (duplicateFields.includes("username")) {
        return res.status(400).json({ message: "Username đã tồn tại" });
      }

      if (duplicateFields.includes("email")) {
        return res.status(400).json({ message: "Email đã tồn tại" });
      }

      return res.status(400).json({
        message: "Username hoặc Email đã tồn tại",
      });
    }

    res.status(500).json({
      message: error.message || "Tạo member thất bại",
    });
  }
};

/* ========= UPDATE ========= */

exports.updateMember = async (req, res) => {
  try {
    const { username, email } = req.body;
    const normalizedUsername = username?.trim();
    const normalizedEmail = email?.trim().toLowerCase();

    const member = await Member.findById(req.params.id);
    if (!member)
      return res.status(404).json({ message: "Không tìm thấy" });

    // Kiểm tra trùng username với member khác
    if (normalizedUsername && normalizedUsername !== member.username) {
      const dup = await Member.findOne({ username: normalizedUsername, _id: { $ne: member._id } });
      if (dup) return res.status(400).json({ message: "Username đã tồn tại" });
    }

    // Kiểm tra trùng email với member khác
    if (normalizedEmail && normalizedEmail !== member.email) {
      const dup = await Member.findOne({ email: normalizedEmail, _id: { $ne: member._id } });
      if (dup) return res.status(400).json({ message: "Email đã tồn tại" });
    }

    member.username = normalizedUsername || member.username;
    member.email = normalizedEmail || member.email;

    await member.save();

    const memberResponse = member.toObject();
    delete memberResponse.password;

    res.json(memberResponse);
  } catch (err) {
    if (err?.code === 11000) {
      const fields = Object.keys(err.keyValue || err.keyPattern || {});
      const field = fields.includes("username") ? "Username" : fields.includes("email") ? "Email" : "Dữ liệu";
      return res.status(400).json({ message: `${field} đã tồn tại` });
    }
    res.status(500).json({ message: "Cập nhật thất bại" });
  }
};

/* ========= TOGGLE ========= */

exports.toggleMemberStatus = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const member = await Member.findById(id);
    if (!member)
      return res.status(404).json({ message: "Không tìm thấy" });

    member.status = !member.status;
    await member.save();

    res.json({
      message: member.status ? "Đã hiện member" : "Đã ẩn member",
      member,
    });
  } catch (err) {
    console.log("Lỗi thật:", err);
    res.status(500).json({ message: "Lỗi server" });
  }
};

/* ========= SOFT DELETE ========= */

exports.softDeleteMember = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const member = await Member.findById(id);
    if (!member)
      return res.status(404).json({ message: "Không tìm thấy" });

    member.isDeleted = true;
    await member.save();

    res.json({ message: "Đã chuyển vào thùng rác" });
  } catch (err) {
    res.status(500).json({ message: "Xóa thất bại" });
  }
};

/* ========= RESTORE ========= */

exports.restoreMember = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID không hợp lệ" });
    }

    const member = await Member.findById(id);
    if (!member)
      return res.status(404).json({ message: "Không tìm thấy" });

    member.isDeleted = false;
    await member.save();

    res.json({ message: "Khôi phục thành công", member });
  } catch (err) {
    res.status(500).json({ message: "Khôi phục thất bại" });
  }
};