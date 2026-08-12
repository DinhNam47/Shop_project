const { PrismaClient } = require("../generated/client");
const prisma = new PrismaClient();
const bcrypt = require("bcryptjs");

const register = async (data) => {
  console.log(data);
  return prisma.user.create({ data });
};
// check mail
const checkEmail = async (email) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      email: email,
    },
  });
  const errors = {};
  if (existingUser) {
    errors.email = "Email đã tồn tại";
  }
  return errors;
};
const checkLoginUser = async (data) => {
  const existingUser = await prisma.user.findFirst({
    where: {
      email: data.email,
      level: 0,
    },
  });
  if (!existingUser) {
    return false;
  }
  const passwordMatch = await bcrypt.compare(
    data.password,
    existingUser.password,  
  );
  if (!passwordMatch) {
    return false;
  }
  return existingUser;
};
const updateUser = async (id, data) => {
  return prisma.user.update({
    where: {
      id: id,
    },
    data: data,
  });
};
const findByEmail = async (email) => {
  return await prisma.user.findFirst({
    where: {
      email: email,
    },
  });
};
module.exports = {
  register,
  checkEmail,
  checkLoginUser,
  updateUser,
  findByEmail
};
