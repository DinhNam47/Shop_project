const userValidation = (data, files) => {
    const errors = {}

    // 1. Kiểm tra name
    if (!data.name || data.name.trim() === '') {
        errors.name = "Tên không được để trống"
    } else if (data.name.length < 3) {
        errors.name = "Tên phải ít nhất 3 ký tự"
    }

    // 2. Kiểm tra email
    if (!data.email || data.email.trim() === '') {
        errors.email = "Email không được để trống"
    } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(data.email)) {
            errors.email = "Email không hợp lệ"
        }
    }

    // 3. Kiểm tra password
    if (!data.password) {
        errors.password = "Mật khẩu không được để trống"
    } else if (data.password.length < 6) {
        errors.password = "Mật khẩu phải >= 6 ký tự"
    }

    // 4. Kiểm tra confirm password (nếu có)
    if (data.confirmPassword !== undefined) {
        if (data.password !== data.confirmPassword) {
            errors.confirmPassword = "Mật khẩu nhập lại không khớp"
        }
    }

    // 5. Kiểm tra avatar (ảnh)
    if (files && files.length > 0) {
        const allowedFormats = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
        const maxSize = 1024 * 1024; // 1MB

        files.forEach(file => {
            // kiểm tra định dạng
            if (!allowedFormats.includes(file.mimetype)) {
                errors.avatar = 'Định dạng file không hợp lệ (chỉ JPEG, PNG, GIF)';
            }

            // kiểm tra dung lượng
            if (file.size > maxSize) {
                errors.avatar = 'Dung lượng file phải nhỏ hơn 1MB';
            }
        })
    }

        return errors
    }

module.exports = userValidation