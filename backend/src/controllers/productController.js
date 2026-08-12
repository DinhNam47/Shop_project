const fs = require("fs");
const path = require("path");
const productModel = require("../models/productModel");

const createProduct = async (req, res) => {
  try {
    // Hỗ trợ xử lý cả trường hợp dùng req.file (1 ảnh) hoặc req.files (nhiều ảnh)
    let imageArray = [];
    if (req.files && req.files.length > 0) {
      imageArray = req.files.map((file) => file.filename);
    } else if (req.file) {
      imageArray = [req.file.filename];
    }

    // Lưu ảnh dưới dạng mảng JSON string ngay từ đầu (ví dụ: '["img1.png"]')
    const image = JSON.stringify(imageArray);

    const {
      id_category,
      id_brand,
      name,
      web_id,
      price,
      status,
      sale,
      condition,
      detail,
      company_profile,
      highlight,
      active,
    } = req.body;

    const product = await productModel.createProduct({
      id_category: Number(id_category),
      id_brand: Number(id_brand),
      id_user: String(req.user.id),
      name,
      image,
      web_id,
      price: Number(price),
      status: Number(status) === 1,
      sale: Number(status) === 1 ? Number(sale || 0) : 0,
      condition,
      detail,
      company_profile,
      highlight: Number(highlight) === 1,
      active: Number(active) === 1,
    });

    return res.status(201).json({
      status: true,
      message: "Thêm sản phẩm thành công",
      data: {
        ...product,
        id: product.id.toString(),
      },
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const getListProduct = async (req, res) => {
  try {
    const products = await productModel.getListProduct(req.user.id);

    return res.status(200).json({
      status: true,
      data: JSON.parse(
        JSON.stringify(products, (_, value) =>
          typeof value === "bigint" ? value.toString() : value,
        ),
      ),
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
const getProductDetail = async (req, res) => {
  try {
    const id = req.params.id;

    // 1. Gọi model để lấy data
    const product = await productModel.getProductById(id);

    // 2. Nếu không tìm thấy
    if (!product) {
      return res.status(404).json({
        status: false,
        message: "Không tìm thấy sản phẩm",
      });
    }

    // 3. Xử lý an toàn kiểu dữ liệu BigInt của Prisma trước khi ép sang JSON
    const safeProduct = JSON.parse(
      JSON.stringify(product, (_, value) =>
        typeof value === "bigint" ? value.toString() : value,
      ),
    );

    // 4. Trả về kết quả cho Frontend
    return res.status(200).json({
      status: true,
      message: "Lấy thông tin sản phẩm thành công",
      data: safeProduct,
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const editProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const {
      id_category,
      id_brand,
      name,
      web_id,
      price,
      status,
      sale,
      condition,
      detail,
      company_profile,
      highlight,
      active,
      imageDelete = [],
    } = req.body;

    // 1. Kiểm tra tồn tại và lấy ảnh cũ từ database
    const product = await productModel.getProductById(id);
    if (!product) {
      return res
        .status(404)
        .json({ status: false, message: "Không tìm thấy sản phẩm" });
    }

    // 2. Chuyển đổi dữ liệu ảnh cũ một cách an toàn
    let oldImages = [];
    if (product.image) {
      try {
        oldImages = JSON.parse(product.image);
      } catch {
        oldImages = [product.image];
      }
    }

    // 3. Xử lý danh sách ảnh cần xóa gửi từ Client
    let deleteImages = imageDelete;
    if (typeof deleteImages === "string") {
      try {
        deleteImages = JSON.parse(deleteImages);
      } catch {
        deleteImages = [deleteImages]; // Fallback nếu frontend chỉ gửi 1 chuỗi không phải JSON
      }
    }

    // Lọc ra các ảnh muốn giữ lại
    let remainImages = oldImages.filter((img) => !deleteImages.includes(img));

    // 4. Xóa file vật lý trong ổ cứng
    deleteImages.forEach((img) => {
      const filePath = path.join(__dirname, "../../public/images", img);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    });

    // 5. Xử lý ảnh mới upload thêm (Hỗ trợ cả req.file và req.files)
    let newImages = [];
    if (req.files && req.files.length > 0) {
      newImages = req.files.map((file) => file.filename);
    } else if (req.file) {
      newImages = [req.file.filename];
    }

    // 6. Gộp danh sách ảnh cũ giữ lại và ảnh mới
    let finalImages = [...remainImages, ...newImages];

    // 7. Cập nhật vào Database
    await productModel.editProduct(id, {
      id_category: Number(id_category),
      id_brand: Number(id_brand),
      name,
      web_id,
      price: Number(price),
      status: Number(status) === 1,
      sale: Number(status) === 1 ? Number(sale || 0) : 0,
      condition,
      detail,
      company_profile,
      highlight: Number(highlight) === 1,
      active: Number(active) === 1,
      image: JSON.stringify(finalImages),
    });

    return res.status(200).json({
      status: true,
      message: "Cập nhật thành công",
    });
  } catch (error) {
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const product = await productModel.getProductById(id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Sản phẩm không tồn tại" });
    }
    await productModel.deleteProduct(id);
    return res.status(200).json({
      success: true,
      message: "Xóa sản phẩm thành công",
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Lỗi server",
    });
  }
};
const searchProductByName = async (req, res) => {
  try {
    const { name } = req.body;

    const products = await productModel.searchProductByName(name);

    // Chuyển BigInt thành String trước khi trả về JSON
    const result = JSON.parse(
      JSON.stringify(products, (key, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return res.json({
      status: true,
      data: result,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
const searchAdvanced = async (req, res) => {
  try {
    const {
      name,
      minPrice,
      maxPrice,
      category,
      brand,
      status,
      page = 1,
      limit = 10,
    } = req.body;

    const result = await productModel.searchAdvanced({
      name,
      minPrice,
      maxPrice,
      category,
      brand,
      status,
      page: Number(page),
      limit: Number(limit),
    });

    return res.status(200).json({
      status: true,
      ...result,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
module.exports = {
  createProduct,
  getListProduct,
  editProduct,
  getProductDetail,
  deleteProduct,
  searchProductByName,
  searchAdvanced
};
