const homeModel = require("../models/homeModel");

const getProducts = async (req, res) => {
  try {
    const products = await homeModel.getProducts();

    const safeProducts = JSON.parse(
      JSON.stringify(products, (_, value) =>
        typeof value === "bigint" ? value.toString() : value,
      ),
    );

    return res.status(200).json({
      status: true,
      message: "Lấy danh sách sản phẩm thành công",
      data: safeProducts,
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
    console.log(req.params);
    const product = await homeModel.getProductDetail(id);
    if (!product) {
      return res
        .status(404)
        .json({ status: false, message: "Không tìm thấy sản phẩm" });
    }
    const safeProduct = JSON.parse(
      JSON.stringify(product, (_, value) =>
        typeof value === "bigint" ? value.toString() : value,
      ),
    );
    console.log(safeProduct);
    console.log(product);
    return res
      .status(200)
      .json({
        status: true,
        message: "Lấy chi tiết sản phẩm thành công",
        data: safeProduct,
      });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
// lấy sản phẩm trong giỏ hàng
const getCartProduct = async (req, res) => {
  try {
    let products = req.body.products;
    // kiểm tra nếu FE gửi String thì parse
    if (typeof products === "string") {
      products = JSON.parse(products);
    }
    // kiểm tra dữ liêu
    if (!products || Object.keys(products).length === 0) {
      return res.status(400).json({ status: false, message: "Giỏ hàng trống" });
    }
    // lấy danh sách id
    const productIds = Object.keys(products).map((id) => BigInt(id));
    // lấy product từ db
    const productData = await homeModel.getCartProduct(productIds);
    // quantity
    const productsWithQuantity = productData.map((product) => ({
      ...product,
      quantity: products[product.id.toString()],
    }));
    const safeProducts = JSON.parse(
      JSON.stringify(productsWithQuantity, (_, value) =>
        typeof value === "bigint" ? value.toString() : value
      )
    );

    return res.status(200).json({
      status: true,
      message: "Lấy sản phẩm giỏ hàng thành công",
      data: safeProducts,
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

module.exports = {
  getProducts,
  getProductDetail,
  getCartProduct
};
