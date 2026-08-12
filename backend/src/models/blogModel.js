const {PrismaClient} = require('../generated/client')
const prisma = new PrismaClient()
const createBlog = async (data) => {
    return await prisma.blog.create({
        data
    });
};

const getAllBlog = async () => {
    return await prisma.blog.findMany({
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    avatar: true
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};
const getBlogDetail = async (id) => {
    return await prisma.blog.findUnique({
        where: {
            id: Number(id)
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    avatar: true
                }
            },
            comments: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            avatar: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'desc'
                }
            }
        }
    });
};
const createComment = async (data) => {
    return await prisma.comment.create({
        data
    });
};

const checkCommentExist = async (blogId, userId) => {
    return await prisma.comment.findFirst({
        where: {
            blogId: Number(blogId),
            userId: Number(userId)
        }
    });
};

const getCommentsByBlog = async (blogId) => {
    return await prisma.comment.findMany({
        where: {
            blogId: Number(blogId),
            parentId: null
        },
        include: {
            user: {
                select: {
                    id: true,
                    name: true,
                    avatar: true
                }
            },
            replies: {
                include: {
                    user: {
                        select: {
                            id: true,
                            name: true,
                            avatar: true
                        }
                    }
                },
                orderBy: {
                    createdAt: 'asc'
                }
            }
        },
        orderBy: {
            createdAt: 'desc'
        }
    });
};
module.exports ={
    createBlog,
    getAllBlog,
    getBlogDetail,
    createComment,
    checkCommentExist,
    getCommentsByBlog
}