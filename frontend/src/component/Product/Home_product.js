    import { useContext, useEffect, useState } from "react";
    import { api } from "../../api";
    import { Link } from "react-router-dom";
    import { SearchContext } from "../Context/SearchContext";

    function Home_product() {
        const [data, setData] = useState([]);
        const {keyword} = useContext(SearchContext)
    useEffect(() => {
        const token = localStorage.getItem("token");

        if (keyword.trim() === "") {
            api.get("/product/list", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }).then((res) => {
                setData(res.data.data || []);
            });
        } else {
            api.post(
                "/product/search-name",
                {
                    name: keyword,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            ).then((res) => {
                setData(res.data.data || []);
            });
        }
    }, [keyword]);

        // ===== xử lý image an toàn =====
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
                return <p>Đang tải sản phẩm...</p>;
            }

            return data.map((value, index) => {
                const images = parseImages(value.image);

                // ✅ FIX IMAGE BACKEND /public/images
                const imageUrl = images[0]
                    ? `http://localhost:4000/public/images/${images[0]}`
                    : "/no-image.png";

                return (
                    <div key={index} className="col-sm-4">
                        <div className="product-image-wrapper">
                            <div className="single-products">

                                {/* PRODUCT IMAGE */}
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

                                {/* OVERLAY */}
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

                            {/* WISHLIST / COMPARE */}
                            <div className="choose">
                                <ul className="nav nav-pills nav-justified">

                                    <li>
                                        <a href="#">
                                            <i className="fa fa-plus-square" /> Wishlist
                                        </a>
                                    </li>

                                    <li>
                                        <Link to={`/home/product/detail/${value.id}`}>
                                            <i className="fa fa-plus-square" /> Add To Cart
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

                    <h2 className="title text-center">
                        Features Items
                    </h2>

                    {renderData()}

                </div>
            </div>
        );
    }

    export default Home_product;