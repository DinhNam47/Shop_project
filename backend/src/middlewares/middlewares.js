    const jwt = require('jsonwebtoken')
        const verifyToken = (req, res, next) =>{
            const authHeader = req.headers['authorization'];
            if(!authHeader){
                return res.status(401).json({message:"Bạn cần đăng nhập!"});
            }
            try{
                // tách chuỗi: nếu có chữ "Bearer ", lấy phần phía sau
                const token = authHeader.startsWith('Bearer ')
                            ? authHeader.split(' ')[1]
                            : authHeader;
            // kiểm tra
            const decoded = jwt.verify(token, 'Bi_Mat_Shop')
            req.user = decoded;
            next();
            }catch(err){
                return res.status(401).json({message: "Token không hợp lệ"})
            }
            
        }
    module.exports = verifyToken;