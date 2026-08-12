import { useState } from "react";
import { api } from "../../api";

function Add_product() {
  const [input, setInput] = useState({
    name: "",
    price: "",
    category: "",
    brand: "",
    sale: 0,
    company_profile: "",
    status: "0", // 0 = New, 1 = Sale
    image: null,
    detail: "",
  });

  const [errors, setErrors] = useState({});

  // Category cố định
  const categories = [
    { id: 1, category: "Giảm đau - Hạ sốt" },
    { id: 2, category: "Kháng sinh" },
    { id: 3, category: "Vitamin - Khoáng chất" },
    { id: 4, category: "Tiêu hóa" },
    { id: 5, category: "Ho - Cảm cúm" },
    { id: 6, category: "Tim mạch" },
  ];

  // Brand cố định
  const brands = [
    { id: 1, brand: "DHG Pharma" },
    { id: 2, brand: "Traphaco" },
    { id: 3, brand: "Imexpharm" },
    { id: 4, brand: "Sanofi" },
    { id: 5, brand: "Pfizer" },
    { id: 6, brand: "Abbott" },
  ];

  function handleInput(e) {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleFile(e) {
    setInput((prev) => ({
      ...prev,
      image: e.target.files[0],
    }));
  }

  function validate() {
    let errorSubmit = {};
    let flag = true;

    if (!input.name) {
      errorSubmit.name = "Vui lòng nhập tên sản phẩm";
      flag = false;
    }

    if (!input.price) {
      errorSubmit.price = "Vui lòng nhập giá";
      flag = false;
    }

    if (!input.category) {
      errorSubmit.category = "Vui lòng chọn category";
      flag = false;
    }

    if (!input.brand) {
      errorSubmit.brand = "Vui lòng chọn brand";
      flag = false;
    }

    if (!input.company_profile) {
      errorSubmit.company_profile = "Vui lòng nhập company";
      flag = false;
    }

    if (!input.detail) {
      errorSubmit.detail = "Vui lòng nhập detail";
      flag = false;
    }

    if (!input.image) {
      errorSubmit.image = "Vui lòng upload hình";
      flag = false;
    }

    if (input.status === "1" && Number(input.sale) <= 0) {
      errorSubmit.sale = "Sale phải lớn hơn 0";
      flag = false;
    }

    setErrors(errorSubmit);

    return flag;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("name", input.name);
    formData.append("price", input.price);

    formData.append("id_category", input.category);
    formData.append("id_brand", input.brand);

    formData.append("status", input.status);
    formData.append("sale", input.sale);

    formData.append("company_profile", input.company_profile);

    formData.append("detail", input.detail);

    formData.append("image", input.image);

    api
      .post("/account/product/add", formData, {
        headers: {
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        alert(res.data.message);

        setInput({
          name: "",
          price: "",
          category: "",
          brand: "",
          sale: 0,
          company_profile: "",
          status: "0",
          image: null,
          detail: "",
        });

        setErrors({});
      })
      .catch((err) => {
        console.log(err);

        if (err.response) {
          alert(err.response.data.message);
        }
      });
  }

  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">Create Product</h2>

        <div className="signup-form product-form">
          <form onSubmit={handleSubmit} encType="multipart/form-data">
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={input.name}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.name}</p>

            <input
              type="number"
              name="price"
              placeholder="Price"
              value={input.price}
              onChange={handleInput}
            />
            <p style={{ color: "red" }}>{errors.price}</p>

            <select
              name="category"
              value={input.category}
              onChange={handleInput}
            >
              <option value="">Please choose category</option>

              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.category}
                </option>
              ))}
            </select>

            <p style={{ color: "red" }}>{errors.category}</p>

            <select
              name="brand"
              value={input.brand}
              onChange={handleInput}
            >
              <option value="">Please choose brand</option>

              {brands.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.brand}
                </option>
              ))}
            </select>

            <p style={{ color: "red" }}>{errors.brand}</p>

            <select
              name="status"
              value={input.status}
              onChange={handleInput}
            >
              <option value="0">New</option>
              <option value="1">Sale</option>
            </select>

            {input.status === "1" && (
              <>
                <input
                  type="number"
                  name="sale"
                  placeholder="Sale %"
                  value={input.sale}
                  onChange={handleInput}
                />

                <p style={{ color: "red" }}>{errors.sale}</p>
              </>
            )}

            <input
              type="text"
              name="company_profile"
              placeholder="Company profile"
              value={input.company_profile}
              onChange={handleInput}
            />

            <p style={{ color: "red" }}>{errors.company_profile}</p>

            <input
              type="file"
              name="image"
              accept="image/*"
              onChange={handleFile}
            />

            <p style={{ color: "red" }}>{errors.image}</p>

            <textarea
              name="detail"
              placeholder="Detail"
              value={input.detail}
              onChange={handleInput}
            />

            <p style={{ color: "red" }}>{errors.detail}</p>

            <button type="submit" className="btn btn-default">
              Create Product
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Add_product;