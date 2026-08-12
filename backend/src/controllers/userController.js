const { Prisma } = require("../generated/client");
const userModel = require("../models/userModel");
const ValidationUser = require("../validation/userValidation");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer")

const register = async (req, res) => {
  try {
    const data = req.body;
    const avatarFiles = req.files || [];
    //validation
    const errors = ValidationUser(data, avatarFiles);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json(errors);
    }
    // check mail
    const errorEmail = await userModel.checkEmail(data.email);
    if (Object.keys(errorEmail).length > 0) {
      return res.status(400).json(errorEmail);
    }
    // xử lý avatart
    const avatar =
      avatarFiles.length > 0 ? avatarFiles.map((file) => file.filename) : [];
    const newUser = {
      name: data.name,
      email: data.email,
      password: await bcrypt.hash(data.password, 10),
      phone: data.phone,
      address: data.address,
      country: data.country,
      level: parseInt(data.level),
      avatar: JSON.stringify(avatar),
    };
    const user = await userModel.register(newUser);
    res.json({ message: "Đăng ký thành công", user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
const loginUser = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({
      message: "Vui lòng nhập email và password",
    });
  }
  const user = await userModel.checkLoginUser(req.body);

  if (!user) {
    return res.status(400).json({
      message: "Sai email hoặc password hoặc không phải khách hàng",
    });
  }

  const token = jwt.sign({ id: user.id, level: user.level }, "Bi_Mat_Shop", {
    expiresIn: "1d",
  });

  res.json({
    message: "Đăng nhập thành công!",
    token,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      level: user.level,
      address: user.address,
      phone: user.phone,
      country: user.country,
      avatar: user.avatar
    },
  });
};
// update user
const updateUser = async (req, res) => {
  try {
    const id = req.user.id;
    const { name, phone, address, country } = req.body;
    console.log(req.body);
    const avatarFiles = req.files || [];
    const updateData = {};
    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (address) updateData.address = address;
    if (country) updateData.country = country;
    if (avatarFiles.length > 0) {
      updateData.avatar = JSON.stringify(
        avatarFiles.map((file) => file.filename),
      );
    }
    const user = await userModel.updateUser(id, updateData);
    return res.status(200).json({ message: "cập nhật thành công", user });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// tạo cấu hình gửi mail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth:{
    user: 'nam84588@gmail.com',
    pass: 'yihc fjag jvzb xzya'
  }
})
// 1. API Gửi link quên mật khẩu
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        
        // Kiểm tra email có tồn tại trong DB BookNest không
        // Giả sử em có hàm userModel.findByEmail, nếu chưa có thì viết thêm nhé
        const user = await userModel.findByEmail(email); 
        
        if (!user) {
            return res.status(404).json({ message: "Email không tồn tại trong hệ thống" });
        }

        // Tạo 1 token đặc biệt chỉ dùng để reset password, hết hạn sau 10 phút
        const resetToken = jwt.sign({ id: user.id }, "Bi_Mat_Reset_Pass", { expiresIn: '10m' });

        // Tạo link trỏ về Frontend React của em
        const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

        // Nội dung email
        const mailOptions = {
            from: 'Nam Support <nam84588@gmail.com>',
            to: email,
            subject: 'Yêu cầu đặt lại mật khẩu',
            html: `
                <h3>Chào ${user.name},</h3>
                <p>Bạn đã yêu cầu đặt lại mật khẩu. Vui lòng click vào link bên dưới để thiết lập mật khẩu mới:</p>
                <a href="${resetLink}" style="background: orange; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Đặt lại mật khẩu</a>
                <p>Link này sẽ hết hạn sau 10 phút.</p>
                <p>Nếu bạn không yêu cầu, vui lòng bỏ qua email này.</p>
            `
        };

        await transporter.sendMail(mailOptions);
        return res.status(200).json({ message: "Vui lòng kiểm tra email để đặt lại mật khẩu" });

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 2. API Cập nhật mật khẩu mới
const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({ message: "Dữ liệu không hợp lệ" });
        }

        // Giải mã token xem còn hạn không và lấy id user ra
        const decoded = jwt.verify(token, "Bi_Mat_Reset_Pass");
        const userId = decoded.id;

        // Mã hóa mật khẩu mới
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // Cập nhật vào DB
        await userModel.updateUser(userId, { password: hashedPassword });

        return res.status(200).json({ message: "Đổi mật khẩu thành công! Bạn có thể đăng nhập lại." });

    } catch (error) {
        if (error.name === "TokenExpiredError") {
            return res.status(400).json({ message: "Link đặt lại mật khẩu đã hết hạn." });
        }
        return res.status(500).json({ message: "Token không hợp lệ hoặc lỗi server" });
    }
};

module.exports = {
  register,
  loginUser,
  updateUser,
  forgotPassword,
  resetPassword
};
