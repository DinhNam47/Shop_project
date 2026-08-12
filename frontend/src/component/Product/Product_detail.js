import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api";

function Product_detail() {
  const { id } = useParams();

  const [data, setData] = useState({});
  const [selectedImage, setSelectedImage] = useState("");
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api
      .get(`/product/detail/${id}`)
      .then((res) => {
        const product = res.data.data;

        setData(product);

        let images = [];

        try {
          images = JSON.parse(product.image);
        } catch {
          images = [product.image];
        }

        if (images.length > 0) {
          setSelectedImage(images[0]);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  // Thêm sản phẩm vào LocalStorage
  const addToCart = () => {
    const numberQty = Number(qty);

    let cart = localStorage.getItem("cart");

    // Nếu chưa có giỏ hàng
    if (!cart) {
      cart = {};
    } else {
      cart = JSON.parse(cart);
    }

    // Nếu sản phẩm đã có thì cộng thêm số lượng
    if (cart[data.id]) {
      cart[data.id] += numberQty;
    } else {
      cart[data.id] = numberQty;
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Đã thêm sản phẩm vào giỏ hàng!");
  };
  // Parse ảnh
  let images = [];

  try {
    images = data.image ? JSON.parse(data.image) : [];
  } catch {
    images = data.image ? [data.image] : [];
  }

  return (
    <div className="col-sm-9 padding-right">
      <div className="product-details">
        {/* LEFT */}
        <div className="col-sm-5">
          <div className="view-product">
            {selectedImage && (
              <>
                <img
                  src={`http://localhost:4000/public/images/${selectedImage}`}
                  alt={data.name}
                  style={{
                    width: "100%",
                    objectFit: "cover",
                  }}
                />

                <a
                  href={`http://localhost:4000/public/images/${selectedImage}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <h3>ZOOM</h3>
                </a>
              </>
            )}
          </div>

          {/* Danh sách ảnh nhỏ */}
          <div
            className="row"
            style={{
              display: "flex",
              gap: 10,
              marginTop: 20,
              flexWrap: "wrap",
            }}
          >
            {images.map((img, index) => (
              <img
                key={index}
                src={`http://localhost:4000/public/images/${img}`}
                alt=""
                onClick={() => setSelectedImage(img)}
                style={{
                  width: 80,
                  height: 80,
                  cursor: "pointer",
                  objectFit: "cover",
                  border:
                    selectedImage === img
                      ? "3px solid orange"
                      : "1px solid #ddd",
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-sm-7">
          <div className="product-information">
            <h2>{data.name}</h2>

            <p>
              <b>Web ID:</b> {data.web_id}
            </p>

            <span>
              <span>{Number(data.price).toLocaleString()} VNĐ</span>

              <label
                style={{
                  marginLeft: 20,
                }}
              >
                Quantity:
              </label>

              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
              />

              <button
                type="button"
                className="btn btn-default cart"
                onClick={addToCart}
              >
                <i className="fa fa-shopping-cart" />
                Add to cart
              </button>
            </span>

            <p>
              <b>Sale:</b> {data.sale}%
            </p>

            <p>
              <b>Condition:</b> {data.condition}
            </p>

            <p>
              <b>Company:</b> {data.company_profile}
            </p>

            <p>
              <b>Status:</b> {data.status ? "Còn hàng" : "Hết hàng"}
            </p>
          </div>
        </div>
      </div>

      {/* DETAIL */}
      <div className="category-tab shop-details-tab">
        <div className="col-sm-12">
          <ul className="nav nav-tabs">
            <li className="active">
              <a href="#details" data-toggle="tab">
                Details
              </a>
            </li>

            <li>
              <a href="#company" data-toggle="tab">
                Company
              </a>
            </li>
          </ul>
        </div>

        <div className="tab-content">
          <div className="tab-pane fade active in" id="details">
            <div className="col-sm-12">
              <p>{data.detail}</p>
            </div>
          </div>

          <div className="tab-pane fade" id="company">
            <div className="col-sm-12">
              <p>{data.company_profile}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Product_detail;
