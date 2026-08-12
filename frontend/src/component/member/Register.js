import { useState } from "react";
import axios from "axios";
import { api } from "../../api";
  function Register(){
    const[input, setInput] = useState({
      name:"",
      email:"",
      password:"",
      phone:"",
      address:"",
      avatar:"",
      country:"",
      level:0
    })
    const [errors, setErrors] = useState({})
    const [avatar, setAvatar] = useState("") 
    const [getFile, setFile] = useState(null)

    //hanlde text
    const hanldeInput =(e)=>{
      const{name,value} = e.target;
      setInput(state =>({...state,[name]:value}))
    }
    //hanlde file avatar Mã hóa
    const hanldeFile =(e)=>{
      const file = e.target.files;
    // gửi file lên api
      let reader = new FileReader();
      reader.onload = (e)=>{
        setAvatar(e.target.result);//cai này để gửi qua api mã hóa
        setFile(file[0])
      }
      reader.readAsDataURL(file[0])
    }

    function xulyloi(){
      let errorsSubmit={}
      let flag = true;

      // kiểm tra name
      if(input.name ===""){
        errorsSubmit.name="vui lòng nhập name"
        flag = false;
      }
      // kiểm tra email
      if(input.email ===""){
        errorsSubmit.email ="vui lòng nhập email"
        flag = false
      }
      // kiểm tra password
      if(input.password === ""){
        errorsSubmit.password="vui lòng nhập password"
        flag = false;
      }
      // kiểm tra phone
      if(input.phone ===""){
        errorsSubmit.phone="vui lòng nhập số điện thoại"
        flag = false
      }
      // kiểm tra địa chỉ
      if(input.address ===""){
        errorsSubmit.address="vui lòng nhập địa chỉ"
        flag = false; 
      }

      // kiểm tra file
      if(!getFile){
        errorsSubmit.avatar="vui lòng upload file"
        flag = false;
      }else{
        // Kiểm tra loại file có phải là ảnh
        const validImageTypes = ["image/jpeg", "image/jpg", "image/png", "image/gif"];
        if (!validImageTypes.includes(getFile.type)) {
            errorsSubmit.avatar = "File không hợp lệ, chỉ chấp nhận ảnh (jpg, png, gif)";
            flag = false;
        }
        // Kiểm tra kích thước file (< 1MB)
        const maxSize = 1 * 1024 * 1024; // 1MB
        if (getFile.size > maxSize) {
          errorsSubmit.avatar = "Ảnh phải nhỏ hơn 1MB";
          flag = false;
        }
      }
      if(input.country ===""){
        errorsSubmit.country="Vui lòng nhập country"
        flag = false;
      }

      
      setErrors(errorsSubmit);
      return flag;
    }

  function hanldeSubmit(e){
      e.preventDefault();
      if(xulyloi()){
        const data ={
            name:input.name,
            email:input.email,
            password: input.password,
            phone: input.phone,
            address: input.address,
            avatar: avatar,
            country: input.country,
            level: 0
        }
        api.post('member/register',data)
              .then((res)=>{
                if(res.data.errors){
                  console.log(res.data.errors)
                  setErrors(res.data.errors)
                }
                else{
                  alert('đăng kí thành công')
                  console.log("thông tin" ,res.data)
                }
              })
              .catch((err)=>{
                if(err.response){
                  console.log("lỗi từ server: ", err.response.data)
                  alert("Đăng kí thất bại"+(err.response.data.message || "Lỗi hệ thống"))
                }else{
                  alert("không thể kết nối với server")
                }
              })
      }
  }
    
    
      return(
        <>
          <form action="#" encType="multipart/form-data" onSubmit={hanldeSubmit}>
              <input type="text" placeholder="Name" name="name" onChange={hanldeInput}/>
              <p style={{ color: "red" }}>{errors.name}</p>
              <input type="email" placeholder="Email Address" name="email" onChange={hanldeInput} />
              <p style={{ color: "red" }}>{errors.email}</p>
              <input type="password" placeholder="Password" name="password" onChange={hanldeInput}/>
              <p style={{ color: "red" }}>{errors.password}</p>
              <input type="number" placeholder="phone" name="phone" onChange={hanldeInput}/>
              <p style={{ color: "red" }}>{errors.phone}</p>
              <input type="text" placeholder="Address" name="address" onChange={hanldeInput} />
              <p style={{ color: "red" }}>{errors.address}</p>
              <input type="file" placeholder="avatar" name="avatar" onChange={hanldeFile}/>
              <p style={{ color: "red" }}>{errors.avatar}</p>
              <input type="text" placeholder="Country" name="country" onChange={hanldeInput}/>
              <p style={{ color: "red" }}>{errors.country}</p>
              <button type="submit" className="btn btn-default">Signup</button>
              </form>
         </>
      )
  }
  export default Register;