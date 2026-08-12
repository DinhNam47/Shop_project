import { useState, useEffect } from "react";
import { api } from "../../api";

// LƯU Ý: Thay đổi URL này cho khớp với port server Node.js của bạn
const SERVER_IMAGE_URL = "http://localhost:4000/public/images/"; 

function Update() {
    const [errors, setErrors] = useState({});
    const [avatarPreview, setAvatarPreview] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [newPassword, setNewPassword] = useState("");
    const [user, setUser] = useState({
        id: "",
        name: "",
        email: "",
        password: "",
        phone: "",
        address: "",
        avatar: "",
        country: "",
        level: 0
    });

    // 1. FETCH DỮ LIỆU BAN ĐẦU
    useEffect(() => {
        const data = localStorage.getItem("auth");
        if (data) {
            const auth = JSON.parse(data);
            
            // --- XỬ LÝ LINK AVATAR TỪ LOCALSTORAGE ---
            let initialAvatarUrl = "";
            if (auth.avatar) {
                try {
                    const parsedAvatar = JSON.parse(auth.avatar);
                    if (parsedAvatar && parsedAvatar.length > 0) {
                        initialAvatarUrl = SERVER_IMAGE_URL + parsedAvatar[0];
                    }
                } catch (error) {
                    console.log("Lỗi parse avatar khi load:", error);
                }
            }

            setUser({
                id: auth.id || "",
                name: auth.name || "",
                email: auth.email || "",
                password: "",
                phone: auth.phone || "",
                address: auth.address || "",
                avatar: auth.avatar || "", // Vẫn giữ chuỗi gốc trong state user
                country: auth.id_country || auth.country || "", 
                level: auth.level || 0
            });
            
            // Gán link ảnh hoàn chỉnh để preview
            setAvatarPreview(initialAvatarUrl);
        }
    }, []);

    // 2. XỬ LÝ SỰ KIỆN INPUT & FILE
    const handleInput = (e) => {
        const { name, value } = e.target;
        setUser(prev => ({ ...prev, [name]: value }));
    };

    const handleFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                setAvatarPreview(event.target.result); // Base64 để preview ảnh vừa chọn
                setSelectedFile(file);
            };
            reader.readAsDataURL(file);
        }
    };

    // 3. VALIDATION
    const validateForm = () => {
        let errorsSubmit = {};
        let isValid = true;

        if (!user.name.trim()) {
            errorsSubmit.name = "Vui lòng nhập họ tên";
            isValid = false;
        }
        if (!user.phone.trim()) {
            errorsSubmit.phone = "Vui lòng nhập số điện thoại";
            isValid = false;
        }
        if (!user.address.trim()) {
            errorsSubmit.address = "Vui lòng nhập địa chỉ";
            isValid = false;
        }
        if (!String(user.country).trim()) {
            errorsSubmit.country = "Vui lòng chọn/nhập quốc gia";
            isValid = false;
        }

        if (selectedFile) {
            const validImageTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
            if (!validImageTypes.includes(selectedFile.type)) {
                errorsSubmit.avatar = "File sai định dạng";
                isValid = false;
            } else if (selectedFile.size > 1024 * 1024) {
                errorsSubmit.avatar = "Ảnh phải nhỏ hơn 1MB";
                isValid = false;
            }
        }

        setErrors(errorsSubmit);
        return isValid;
    };

    // 4. SUBMIT FORM
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        const token = localStorage.getItem("token");
        const formData = new FormData();
        
        formData.append("id", user.id);
        formData.append("name", user.name);
        formData.append("email", user.email);
        formData.append("phone", user.phone);
        formData.append("address", user.address);
        formData.append("level", user.level);
        
        // Ép kiểu country sang số
        formData.append("id_country", Number(user.country)); 

        if (newPassword) {
            formData.append("password", newPassword);
        }

        if (selectedFile) {
            formData.append("avatar", selectedFile);
        }

        const config = {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'multipart/form-data'
            }
        };

        api.put(`member/update`, formData, config)
            .then((res) => {
                const responseData = res.data;
                
                if (responseData.token) {
                    localStorage.setItem("token", responseData.token);
                }

                const updatedAuth = responseData.Auth || responseData.auth || responseData.user || responseData.data;
                
                if (updatedAuth) {
                    localStorage.setItem("auth", JSON.stringify(updatedAuth));
                    
                    setUser(prev => ({
                        ...prev,
                        ...updatedAuth,
                        country: updatedAuth.id_country || updatedAuth.country || prev.country
                    }));

                    // --- XỬ LÝ LINK AVATAR SAU KHI UPDATE THÀNH CÔNG ---
                    let updatedAvatarUrl = avatarPreview; // Mặc định giữ preview hiện tại
                    if (updatedAuth.avatar) {
                        try {
                            const parsedAvatar = JSON.parse(updatedAuth.avatar);
                            if (parsedAvatar && parsedAvatar.length > 0) {
                                updatedAvatarUrl = SERVER_IMAGE_URL + parsedAvatar[0];
                            }
                        } catch (error) {
                            console.log("Lỗi parse avatar sau update:", error);
                        }
                    }
                    setAvatarPreview(updatedAvatarUrl);
                }
                
                alert("Update thành công!");
            })
            .catch((err) => {
                console.error("Lỗi POST API", err);
                alert("Cập nhật thất bại, vui lòng kiểm tra console.");
            });
    };

    return (
        <div className="col-sm-9">
            <div className="blog-post-area">
                <h2 className="title text-center">Update user</h2>
                <div className="signup-form">
                    <h2>Update Profile!</h2>
                    <form encType="multipart/form-data" onSubmit={handleSubmit}>
                        <input type="text" placeholder="Name" name="name" value={user.name} onChange={handleInput} />
                        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}

                        <input type="email" placeholder="Email Address" name="email" value={user.email} readOnly className="bg-gray-100 cursor-not-allowed" />

                        <input type="password" placeholder="Nhập password mới (không bắt buộc)" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />

                        <input type="tel" placeholder="Phone" name="phone" value={user.phone} onChange={handleInput} />
                        {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}

                        <input type="text" placeholder="Address" name="address" value={user.address} onChange={handleInput} />
                        {errors.address && <p style={{ color: "red" }}>{errors.address}</p>}

                        {/* Hiển thị avatar preview nếu có */}
                        {avatarPreview && <img src={avatarPreview} alt="Avatar" style={{ width: "100px", height: "100px", objectFit: "cover", marginBottom: "10px", borderRadius: "5px" }} />}
                        
                        <input type="file" name="avatar" onChange={handleFile} />
                        {errors.avatar && <p style={{ color: "red" }}>{errors.avatar}</p>}

                        <input type="text" placeholder="Country" name="country" value={user.country} onChange={handleInput} />
                        {errors.country && <p style={{ color: "red" }}>{errors.country}</p>}

                        <button type="submit" className="btn btn-default">Update</button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Update;