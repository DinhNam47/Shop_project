import React, { useEffect, useState } from "react";
import { api } from "../../api";
import { Link } from "react-router-dom";

function MyProduct() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    api.get("/account/product/list", {
        headers: {
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        // Backend trả về res.data.data là mảng sản phẩm
        setData(res.data.data || []);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Lỗi API List:", error);
        setIsLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Bạn có chắc muốn xóa sản phẩm này không?")) {
      return;
    }

    const token = localStorage.getItem("token");

    api.delete(`/account/product/delete/${id}`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      })
      .then((res) => {
        alert(res.data.message || "Xóa thành công!");
        // Cập nhật lại state để ẩn sản phẩm vừa xóa khỏi giao diện
        setData((prev) => prev.filter((item) => item.id !== id));
      })
      .catch((error) => {
        console.error("Lỗi API Delete:", error);
        alert("Có lỗi xảy ra khi xóa sản phẩm.");
      });
  };

  const renderData = () => {
    if (isLoading) {
      return (
        <tr>
          <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
            Đang tải dữ liệu...
          </td>
        </tr>
      );
    }

    if (data.length === 0) {
      return (
        <tr>
          <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
            Không có dữ liệu sản phẩm.
          </td>
        </tr>
      );
    }

    return data.map((value) => {
      // XỬ LÝ ẢNH: Parse JSON string thành mảng và lấy ảnh đầu tiên
      let imageToDisplay = "";
      if (value.image) {
        try {
          const parsedImages = JSON.parse(value.image);
          // Lấy ảnh đầu tiên trong mảng để hiển thị ở list
          imageToDisplay = Array.isArray(parsedImages) && parsedImages.length > 0 
            ? parsedImages[0] 
            : value.image; 
        } catch (e) {
          imageToDisplay = value.image; // Fallback nếu nó không phải JSON
        }
      }

      return (
        <tr key={value.id}>
          <td className="cart_product">
            <p>{value.id}</p>
          </td>

          <td className="cart_description">
            <h4>{value.name}</h4>
          </td>

          <td className="cart_product">
            {imageToDisplay ? (
              <img
                src={`http://localhost:4000/public/images/${imageToDisplay}`}
                alt={value.name}
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
            ) : (
              <span>Không có ảnh</span>
            )}
          </td>

          <td className="cart_price">
            <p>{value.price}</p>
          </td>

          <td className="cart_total" style={{ textAlign: "center" }}>
            {/* Edit */}
            <Link
              to={`/account/product/edit/${value.id}`}
              style={{ marginRight: "12px", color: "#428bca", fontSize: "18px" }}
              title="Chỉnh sửa"
            >
              <i className="fa fa-pencil-square-o" aria-hidden="true"></i>
            </Link>

            {/* Delete */}
            <a
              href="#!"
              onClick={(e) => {
                e.preventDefault();
                handleDelete(value.id);
              }}
              style={{ color: "#d9534f", fontSize: "18px", cursor: "pointer" }}
              title="Xóa"
            >
              <i className="fa fa-times" aria-hidden="true"></i>
            </a>
          </td>
        </tr>
      );
    });
  };

  return (
    <div className="col-sm-9">
      <div className="table-responsive cart_info">
        <table className="table table-condensed">
          <thead>
            <tr className="cart_menu" style={{ background: "#FE980F", color: "#fff" }}>
              <td className="id">ID</td>
              <td className="description">Name</td>
              <td className="image">Image</td>
              <td className="price">Price</td>
              <td className="total" style={{ textAlign: "center" }}>Action</td>
            </tr>
          </thead>
          {/* SỬA LẠI: Gom tất cả thẻ <tr> vào trong 1 thẻ <tbody> duy nhất */}
          <tbody>
            {renderData()}
          </tbody>
        </table>

        <Link to="/account/product/create" className="btn-submit btn btn-primary">
          Add New
        </Link>
      </div>
    </div>
  );
}

export default MyProduct; 