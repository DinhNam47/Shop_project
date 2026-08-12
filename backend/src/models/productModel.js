const { PrismaClient } = require("../generated/client");
const prisma = new PrismaClient();
const createProduct = async (data) => {
  return await prisma.product.create({
    data,
  });
};

const getListProduct = async (id_user) => {
  return await prisma.product.findMany({
    where: {
      id_user: String(id_user),
    },
    orderBy: {
      id: "asc",
    },
  });
};

// ĐÃ THÊM: Hàm này bắt buộc phải có để editProduct bên Controller gọi được
const getProductById = async (id) => {
  return await prisma.product.findUnique({
    where: {
      id: BigInt(id),
    },
  });
};

const editProduct = async (id, data) => {
  return await prisma.product.update({
    where: {
      id: BigInt(id),
    },
    data,
  });
};
const deleteProduct = async (id) => {
  return await prisma.product.delete({
    where: {
      id: BigInt(id)
    },
  });
};
const searchProductByName = async (name) => {
  return await prisma.product.findMany({
    where: {
      name: {
        contains: name,
      },
    },
    orderBy: {
      id: "desc",
    },
  });
};
const searchAdvanced = async ({
  name,
  minPrice,
  maxPrice,
  category,
  brand,
  status,
  page = 1,
  limit = 9,
}) => {

  const where = {};

  // Name
  if (name && name.trim() !== "") {
    where.name = {
      contains: name,
    };
  }

  // Price
  if (
    minPrice !== undefined &&
    maxPrice !== undefined &&
    minPrice !== "" &&
    maxPrice !== ""
  ) {
    where.price = {
      gte: Number(minPrice),
      lte: Number(maxPrice),
    };
  }

  // Category
  if (category !== undefined && category !== "") {
    where.id_category = Number(category);
  }

  // Brand
  if (brand !== undefined && brand !== "") {
    where.id_brand = Number(brand);
  }

  // Status
  if (status !== undefined && status !== "") {
    where.status = status === "true" || status === true;
  }

  page = Number(page);
  limit = Number(limit);

  const total = await prisma.product.count({
    where,
  });

  let data = await prisma.product.findMany({
    where,
    skip: (page - 1) * limit,
    take: limit,
    orderBy: {
      created_at: "desc",
    },
  });

  // Convert BigInt -> Number
  data = JSON.parse(
    JSON.stringify(
      data,
      (_, value) =>
        typeof value === "bigint" ? Number(value) : value
    )
  );

  return {
    data,
    total,
    currentPage: page,
    totalPage: Math.ceil(total / limit),
  };
};

module.exports = {
  searchAdvanced,
};

module.exports = {
  createProduct,
  getListProduct,
  getProductById,
  editProduct,
  deleteProduct,
  searchProductByName,
  searchAdvanced
};