import { useEffect, useState } from "react";
import { api } from "../../api";
import { Link } from "react-router-dom";

function Search() {
  const [data, setData] = useState([]);

  const [filters, setFilters] = useState({
    name: "",
    minPrice: "",
    maxPrice: "",
    category: "",
    brand: "",
    status: "",
  });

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

  useEffect(() => {
    handleSearch();
  }, []);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const handlePrice = (e) => {
    if (!e.target.value) {
      setFilters({
        ...filters,
        minPrice: "",
        maxPrice: "",
      });
      return;
    }

    const [minPrice, maxPrice] = e.target.value.split("-");

    setFilters({
      ...filters,
      minPrice,
      maxPrice,
    });
  };

  const handleSearch = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.post(
        "/product/search-advanced",
        {
          ...filters,
          page: 1,
          limit: 9,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setData(res.data.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  function parseImages(image) {
    try {
      const parsed = JSON.parse(image);
      return Array.isArray(parsed) ? parsed : [image];
    } catch {
      return [image];
    }
  }
  function renderData() {
    if (data.length === 0) {
      return <h3 className="text-center">Không tìm thấy sản phẩm</h3>;
    }

    return data.map((value, index) => {
      const images = parseImages(value.image);

      const imageUrl = images[0]
        ? `http://localhost:4000/public/images/${images[0]}`
        : "/no-image.png";

      return (
        <div key={index} className="col-sm-4">
          <div className="product-image-wrapper">
            <div className="single-products">
              <div className="productinfo text-center">
                <img src={imageUrl} alt="" />

                <h2>{value.price} VND</h2>

                <p>{value.name}</p>

                <Link
                  to={`/home/product/detail/${value.id}`}
                  className="btn btn-default add-to-cart"
                >
                  Xem chi tiết
                </Link>
              </div>

              <div className="product-overlay">
                <div className="overlay-content">
                  <h2>{value.price} VND</h2>

                  <p>{value.name}</p>

                  <Link
                    to={`/home/product/detail/${value.id}`}
                    className="btn btn-default add-to-cart"
                  >
                    Xem chi tiết
                  </Link>
                </div>
              </div>
            </div>

            <div className="choose">
              <ul className="nav nav-pills nav-justified">
                <li>
                  <a href="#">
                    <i className="fa fa-plus-square"></i>
                    Wishlist
                  </a>
                </li>

                <li>
                  <Link to={`/home/product/detail/${value.id}`}>
                    <i className="fa fa-plus-square"></i>
                    Add To Cart
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      );
    });
  }

  return (
    <div className="col-sm-9 padding-right">
      <div className="features_items">
        <h2 className="title text-center">Search Product</h2>

        <div className="row">
          <div className="col-sm-3">
            <input
              className="form-control"
              placeholder="Product Name"
              name="name"
              value={filters.name}
              onChange={handleChange}
            />
          </div>

          <div className="col-sm-2">
            <select className="form-control" onChange={handlePrice}>
              <option value="">Price</option>
              <option value="0-100000">0 - 100.000</option>
              <option value="100000-500000">100.000 - 500.000</option>
              <option value="500000-1000000">500.000 - 1.000.000</option>
              <option value="1000000-5000000">1.000.000 - 5.000.000</option>
            </select>
          </div>

          <div className="col-sm-2">
            <select
              className="form-control"
              name="category"
              value={filters.category}
              onChange={handleChange}
            >
              <option value="">Category</option>

              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.category}
                </option>
              ))}
            </select>
          </div>

          <div className="col-sm-2">
            <select
              className="form-control"
              name="brand"
              value={filters.brand}
              onChange={handleChange}
            >
              <option value="">Brand</option>

              {brands.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.brand}
                </option>
              ))}
            </select>
          </div>

          <div className="col-sm-2">
            <select
              className="form-control"
              name="status"
              value={filters.status}
              onChange={handleChange}
            >
              <option value="">Status</option>
              <option value="false">New</option>
              <option value="true">Sale</option>
            </select>
          </div>
        </div>

        <br />

        <button className="btn btn-warning" onClick={handleSearch}>
          Search
        </button>

        <hr />

        {renderData()}
      </div>
    </div>
  );
}

export default Search;
