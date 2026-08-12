import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { api } from "../../api";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    sale: 0,
    company: "",
    status: "1",
    detail: "",
    avatar: [],
    id_user: ""
  });

  const [errors, setErrors] = useState({});
  const [oldImages, setOldImages] = useState([]);
  const [deleteList, setDeleteList] = useState([]);

  // KHỞI TẠO DỮ LIỆU CỐ ĐỊNH (Không cần gọi API nữa)
  const [categories] = useState([
    { id: 1, category: "Thuốc Không Kê Đơn" },
    { id: 2, category: "Thực Phẩm Chức Năng" },
    { id: 3, category: "Mẹ & Bé" },
    { id: 4, category: "Chăm Sóc Cá Nhân" },
    { id: 5, category: "Thiết Bị Y Tế" }
  ]);

  const [brands] = useState([
    { id: 1, brand: "GSK" },
    { id: 2, brand: "Vitabiotics" },
    { id: 3, brand: "Traphaco" },
    { id: 4, brand: "Dược Hậu Giang" },
    { id: 5, brand: "OPV" }
  ]);

  // Lấy chi tiết sản phẩm dựa vào ID
  useEffect(() => {
    const token = localStorage.getItem("token");
    const config = {
      headers: {
        'Authorization': "Bearer " + token,
      }
    };

    api.get(`/account/product/detail/${id}`, config)
      .then(res => {
        const data = res.data.data;
        setProduct({
          id_user: data.id_user || "",
          name: data.name || "",
          price: data.price || "",
          category: data.id_category || "",
          brand: data.id_brand || "",
          sale: data.sale || 0,
          company: data.company_profile || "",
          status: data.status === false ? "0" : "1",
          detail: data.detail || "",
          avatar: []
        });

        // Xử lý mảng ảnh cũ
        let images = [];
        if (data.image) {
          try {
            images = JSON.parse(data.image);
          } catch {
            images = [data.image];
          }
        }
        setOldImages(images);
      })
      .catch(err => {
        console.log("Lỗi lấy chi tiết sản phẩm:", err);
        alert("Không thể tải thông tin sản phẩm. Vui lòng kiểm tra lại API Detail.");
      });
  }, [id]);

  function handleInput(e) {
    const { name, value } = e.target;
    setProduct(state => ({ ...state, [name]: value }));
  }

  function handleFile(e) {
    const files = Array.from(e.target.files || []);
    const total = (oldImages.length - deleteList.length) + files.length;
    if (total > 3) {
      setErrors(state => ({ ...state, avatar: "Tối đa 3 hình ảnh" }));
      return;
    }
    setProduct(state => ({ ...state, avatar: files }));
    setErrors(state => ({ ...state, avatar: "" }));
  }

  function handleCheck(filesname, checked) {
    setDeleteList(prev => checked ? [...prev, filesname] : prev.filter(item => item !== filesname));
  }

  function validateForm() {
    let errorsSubmit = {};
    let flag = true;
    
    if (product.name === "") {
      errorsSubmit.name = "Vui lòng nhập name";
      flag = false;
    } else if (product.name.length < 5) {
      errorsSubmit.name = "Tên sản phẩm phải lớn hơn 5 ký tự";
      flag = false;
    }
    if (product.price === "") {
      errorsSubmit.price = "Vui lòng nhập price";
      flag = false;
    }
    if (product.category === "") {
      errorsSubmit.category = "Vui lòng chọn category";
      flag = false;
    }
    if (product.brand === "") {
      errorsSubmit.brand = "Vui lòng chọn brand";
      flag = false;
    }
    if (product.company === "") {
      errorsSubmit.company = "Vui lòng nhập company";
      flag = false;
    }
    if (product.status === "0" && Number(product.sale) <= 0) {
      errorsSubmit.sale = "Vui lòng nhập sale hợp lệ (từ 1 đến 100)";
      flag = false;
    }
    if (product.detail === "") {
      errorsSubmit.detail = "Vui lòng nhập detail";
      flag = false;
    }

    const files = product.avatar || [];
    const currentImagesCount = oldImages.length - deleteList.length;
    const totalImages = currentImagesCount + files.length;

    if (totalImages > 3) {
      errorsSubmit.avatar = "Tổng số ảnh tối đa là 3 (Đã có: " + currentImagesCount + ", Upload thêm: " + files.length + ")";
      flag = false;
    } else {
      const allowedExt = ["png", "jpg", "jpeg"];
      for (let i = 0; i < files.length; i++) {
        const ext = files[i].name.split(".").pop().toLowerCase();
        if (!allowedExt.includes(ext)) {
          errorsSubmit.avatar = "Chỉ chấp nhận file ảnh (.png, .jpg, .jpeg)";
          flag = false;
          break;
        }
      }
    }
    setErrors(errorsSubmit);
    return flag;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (validateForm()) {
      let formData = new FormData();
      formData.append("id_user", product.id_user);
      formData.append("name", product.name);
      formData.append("price", product.price);
      formData.append("id_category", product.category);
      formData.append("id_brand", product.brand);
      formData.append("sale", product.status === "0" ? product.sale : 0);
      formData.append("company_profile", product.company);
      formData.append("status", product.status);
      formData.append("detail", product.detail);

      const files = product.avatar || [];
      for (let i = 0; i < files.length; i++) {
        formData.append('image', files[i]); 
      }
      
      formData.append('imageDelete', JSON.stringify(deleteList));
      
      const token = localStorage.getItem("token");
      const config = {
        headers: {
          'Authorization': 'Bearer ' + token,
        }
      };
      
      api.put(`/account/product/edit/${id}`, formData, config)
        .then((res) => {
          if (res.data.status === false || res.data.errors) {
             setErrors(res.data.errors || {});
             alert("Lỗi: " + (res.data.message || "Vui lòng kiểm tra lại dữ liệu"));
             return;
          }
          alert("Cập nhật sản phẩm thành công!");
          navigate('/account/product/list');
        })
        .catch((error) => {
          console.log("Lỗi API Cập nhật:", error);
          alert("Có lỗi xảy ra khi kết nối API");
        });
    }
  }

  function renderData() {
    if (oldImages.length > 0) {
      return (
        <ul style={{ display: "flex", gap: "10px", padding: 0, margin: "10px 0", listStyle: "none" }}>
          {oldImages.map((img, index) => (
            <li key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
              <img
                src={`http://localhost:4000/public/images/${img}`} 
                alt="old-product"
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <label style={{ cursor: "pointer", display: "flex", alignItems: "center" }}>
                <input
                  style={{ transform: "scale(1.2)", marginRight: "5px" }}
                  type="checkbox"
                  value={img}
                  checked={deleteList.includes(img)}
                  onChange={(e) => handleCheck(img, e.target.checked)}
                />
                <span style={{color: "red", fontSize: "14px"}}>Xóa</span>
              </label>
            </li>
          ))}
        </ul>
      );
    }
    return null;
  }

  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">Edit product!</h2>

        <div className="signup-form product-form">
          <form encType="multipart/form-data" onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" name="name" value={product.name} onChange={handleInput} />
            <p style={{ color: "red" }}>{errors.name}</p>

            <input type="text" placeholder="Price" name="price" value={product.price} onChange={handleInput} />
            <p style={{ color: "red" }}>{errors.price}</p>

            <select name="category" value={product.category} onChange={handleInput}>
              <option value="">Please choose category</option>
              {categories.map((value) => {
                return (
                  <option key={value.id} value={value.id}>{value.category}</option>
                )
              })}
            </select>
            <p style={{ color: "red" }}>{errors.category}</p>

            <select name="brand" value={product.brand} onChange={handleInput}>
              <option value="">Please choose brand</option>
              {brands.map((brand) => {
                return (
                  <option key={brand.id} value={brand.id}>{brand.brand}</option>
                )
              })}
            </select>
            <p style={{ color: "red" }}>{errors.brand}</p>

            <select name="status" value={product.status} onChange={handleInput}>
              <option value="1">New </option>
              <option value="0">Sale </option>
            </select>

            {product.status === "0" && (
              <div className="sale-row" style={{ display: "flex", alignItems: "center" }}>
                <input 
                  className="pf-input sale-input" 
                  type="number" 
                  name="sale" 
                  min="0" max="100" 
                  placeholder="0" 
                  value={product.sale} 
                  onChange={handleInput}
                  style={{ width: "80px", marginRight: "8px" }} 
                />
                <span className="percent-label" style={{ fontSize: "16px", fontWeight: "bold" }}> % </span>
                <p style={{ color: "red", marginLeft: "10px", marginBottom: "0" }}>{errors.sale}</p>
              </div>
            )}

            <input type="text" name="company" placeholder="Company profile" value={product.company} onChange={handleInput} />
            <p style={{ color: "red" }}>{errors.company}</p>

            <input type="file" name="avatar" multiple onChange={handleFile} />
            <p style={{ color: "red" }}>{errors.avatar}</p>

            {renderData()}

            <textarea placeholder="Detail" name="detail" value={product.detail} onChange={handleInput} />
            <p style={{ color: "red" }}>{errors.detail}</p>

            <button type="submit" className="btn-submit">Update Product</button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditProduct;