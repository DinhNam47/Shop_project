import { useState } from "react";
import { api } from "../../api";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (email === "") {
            setError("Vui lòng nhập email.");
            return;
        }

        setIsLoading(true);
        api.post("member/forget-pass", { email })
            .then((res) => {
                setSuccess(res.data.message);
                setEmail(""); // Xóa trắng input sau khi gửi thành công
            })
            .catch((err) => {
                setError(err.response?.data?.message || "Có lỗi xảy ra.");
            })
            .finally(() => {
                setIsLoading(false);
            });
    };

    return (
        <section style={{ marginTop: '50px', marginBottom: '50px' }}>
            <div className="container">
                <div className="row">
                    <div className="col-sm-4 col-sm-offset-4">
                        <div className="login-form">
                            <h2 className="title text-center">Quên Mật Khẩu</h2>
                            <p className="text-center">Nhập email của bạn để nhận link khôi phục mật khẩu.</p>
                            
                            <form onSubmit={handleSubmit}>
                                <input 
                                    type="email" 
                                    placeholder="Email Address" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                />
                                {error && <p style={{ color: "red" }}>{error}</p>}
                                {success && <p style={{ color: "green" }}>{success}</p>}
                                
                                <button type="submit" className="btn btn-default" disabled={isLoading}>
                                    {isLoading ? "Đang gửi..." : "Gửi link khôi phục"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default ForgotPassword;