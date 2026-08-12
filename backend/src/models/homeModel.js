const { PrismaClient } = require("../generated/client");
const prisma = new PrismaClient();

const getProducts = async () => {
  return await prisma.product.findMany({
    orderBy: {
      id: "desc",
    },
    take: 6,
  });
};
const getProductDetail = async (id) => {
  return await prisma.product.findUnique({
    where: {
      id: BigInt(id),
    },
  });
};
// lấy sản phẩm trong cart
const getCartProduct = async (productIds) => {
  return await prisma.product.findMany({
    where: {
      id: {
        in: productIds,
      },
    },
    orderBy: {
      id: "asc",
    },
  });
};

module.exports = {
  getProducts,
  getProductDetail,
  getCartProduct
};
