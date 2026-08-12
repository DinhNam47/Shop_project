import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { api } from "../../api";

function ResetPassword() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token"); // Lấy token từ URL: ?token=...
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (password === "" || confirmPassword === "") {
            setError("Vui lòng nhập đầy đủ thông tin.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Mật khẩu xác nhận không khớp.");
            return;
        }

        setIsLoading(true);
        // Gửi token và password mới xuống backend
        api.post("member/reset-pass", { token, newPassword: password })
            .then((res) => {
                alert(res.data.message);
                navigate("/login"); // Thành công thì về trang Login
            })
            .catch((err) => {
                setError(err.response?.data?.message || "Link đã hết hạn hoặc không hợp lệ.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    // Nếu trên URL không có token thì không hiện form
    if (!token) {
        return <h3 className="text-center" style={{marginTop: '100px', color: 'red'}}>Link khôi phục không hợp lệ!</h3>;
    }

    return (
        <section style={{ marginTop: '50px', marginBottom: '50px' }}>
            <div className="container">
                <div className="row">
                    <div className="col-sm-4 col-sm-offset-4">
                        <div className="signup-form">
                            <h2 className="title text-center">Đặt Lại Mật Khẩu</h2>
                            <form onSubmit={handleSubmit}>
                                <input 
                                    type="password" 
                                    placeholder="Mật khẩu mới" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                                <input 
                                    type="password" 
                                    placeholder="Xác nhận mật khẩu mới" 
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                />
                                
                                {error && <p style={{ color: "red" }}>{error}</p>}
                                
                                <button type="submit" className="btn btn-default" disabled={isLoading}>
                                    {isLoading ? "Đang xử lý..." : "Cập nhật mật khẩu"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ResetPassword;