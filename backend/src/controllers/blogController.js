const blogModel = require('../models/blogModel')
const jwt = require('jsonwebtoken')
const { PrismaClient } = require('../generated/client');
const prisma = new PrismaClient();

const createBlog = async (req, res) => {
    try {

        const { title, description, content, userId } = req.body;

        const image = req.file ? req.file.filename : null;

        const blog = await blogModel.createBlog({
            title,
            image,
            description,
            content,
            userId: parseInt(userId)
        });

        return res.status(201).json({
            message: "Tạo blog thành công",
            data: blog
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};
const getAllBlog = async(req, res) =>{
    try{
        const blog = await blogModel.getAllBlog();
        return res.status(200).json({message: "Lấy danh sách thành công", data: blog,})
    } catch(error){
        return res.status(500).json({message: error.message})
    }
}
const getBlogDetail = async(req, res) =>{
    try{
        const {id} = req.params;
        const blog = await blogModel.getBlogDetail(id);
        if(!blog){
            return res.status(404).json({message: "Không tìm thấy bài viết"})
        }
        return res.status(200).json({message: "lấy chi tiết blog thành công", data: blog})
    }catch(error){
        return res.status(500).json({message: error.message})
    }
}
const createComment = async (req, res) => {
    try {

        const { blogId, content, parentId } = req.body;

        if (!blogId) {
            return res.status(400).json({
                message: "Vui lòng chọn bài blog"
            });
        }

        if (!content) {
            return res.status(400).json({
                message: "Vui lòng nhập nội dung bình luận"
            });
        }

        const userId = req.user.id;

        const user = await prisma.user.findUnique({
            where: {
                id: Number(userId)
            }
        });

        if (!user) {
            return res.status(404).json({
                message: "Không tìm thấy user"
            });
        }

        const blog = await prisma.blog.findUnique({
            where: {
                id: Number(blogId)
            }
        });

        if (!blog) {
            return res.status(404).json({
                message: "Không tìm thấy blog"
            });
        }

        // Chỉ kiểm tra 1 lần đối với comment cha
        if (!parentId) {

            const existed =
                await blogModel.checkCommentExist(
                    blogId,
                    userId
                );

            if (existed) {
                return res.status(400).json({
                    message:
                        "Bạn đã bình luận bài viết này rồi"
                });
            }
        }

        const comment =
            await blogModel.createComment({
                content,
                blogId: Number(blogId),
                userId: Number(userId),
                parentId: parentId
                    ? Number(parentId)
                    : null,
                level: parentId ? 1 : 0
            });

        return res.status(201).json({
            message: "Bình luận thành công",
            data: comment
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};

const getCommentByBlog = async (req, res) => {
    try {

        const { id } = req.params;

        const comments =
            await blogModel.getCommentsByBlog(id);

        return res.status(200).json({
            message: "Lấy comment thành công",
            data: comments
        });

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};
module.exports ={
    createBlog,
    getAllBlog,
    getBlogDetail,
    createComment,
    getCommentByBlog
}