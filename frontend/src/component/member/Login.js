import axios from "axios";
import { useEffect, useState } from "react";
import {useNavigate, Link} from "react-router-dom"
import { api } from "../../api";
function Login(){
    const [input,setInput] = useState({
        email:"",
        password: "",

    })  
    const[errors, setErrors]= useState({});
    const navigate = useNavigate();
    // nếu đã login thì về luôn trang chủ
    useEffect(()=>{
        const token = localStorage.getItem("token");
        if(token){
            navigate("/")
        }
    },[navigate])
    // handleInput
    const handleInput =(e)=>{
        const{name,value} = e.target;
        setInput(state => ({...state,[name]:value}))
    }
    function Xulyloi(){
        let errorsSubmit={};
        let flag = true;
        if(input.email ===""){
            errorsSubmit.email="vui lòng nhập email"
            flag = false;
        }
        if(input.password===""){
            errorsSubmit.password="vui lòng nhập password"
            flag = false;
        }
        setErrors(errorsSubmit);
        return flag
    }
    function hanldeSubmit(e){
        e.preventDefault();
        if(Xulyloi()){
            let data = {
                email: input.email,
                password: input.password,
                level: 0
            };
        api.post('member/login',data)
            .then((res)=>{
                if(res.data.errors){
                    console.log("Kết quả từ API:", res.data); 
                    setErrors(res.data.errors)
                    alert("Email hoặc Password không đúng.")
                }else{
                  
                    console.log("thông tin",res.data)
                    // lưu token và thông tin user
                    localStorage.setItem('token', res.data.token)
                    if (res.data.Auth) {
                         localStorage.setItem("auth", JSON.stringify(res.data.Auth));
                    } else if (res.data.user) {
                        localStorage.setItem("auth", JSON.stringify(res.data.user));
                    } else if (res.data.data) {
                        localStorage.setItem("auth", JSON.stringify(res.data.data));
                    } else {
                        console.log("⚠️ API không có dữ liệu user:", res.data);
                    }
                    alert("Login Thành công")
                    navigate("/");
                }
            })
            .catch((errors)=>{
                if(errors.response){
                    console.log(errors.response.data)
                    alert(errors.response.data.message || "Đăng nhập thất bại")
                }else{
                    console.log("Lỗi mạng hoặc server không phản hồi", errors.message)
                }
            })
        }
    }

    return(
        <>
            <form action="#" onSubmit={hanldeSubmit}>
                <input type="email" placeholder="Email Address" name="email" onChange={handleInput} />
                 <p style={{ color: "red" }}>{errors.email}</p>
                 <input type="password" placeholder="Password" name="password" onChange={handleInput} />
                 <p style={{ color: "red" }}>{errors.password}</p>
                    <span>
                        <input type="checkbox" className="checkbox" /> 
                            Keep me signed in
                    </span>
                <div style={{ marginTop: '10px', marginBottom: '15px' }}>
                    <Link to="/forgot-password" style={{ color: '#FE980F', textDecoration: 'none' }}>
                        Quên mật khẩu?
                    </Link>
                </div>
                <button type="submit" className="btn btn-default">Login</button>
            </form>
        </>

    )
}
export default Login;   