import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api";

function BlogList() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/blog/list")
      .then((res) => {
        setData(res.data.data);
      })
      .catch((error) => {
        console.log("Lỗi API:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  function renderData() {
    if (loading) {
      return <p>Đang tải dữ liệu...</p>;
    }

    if (data.length === 0) {
      return <p>Không có dữ liệu blog.</p>;
    }

    return data.map((value) => {
      return (
        <div key={value.id} className="single-blog-post">
          <h3>{value.title}</h3>

          <div className="post-meta">
            <ul>
              <li>
                <i className="fa fa-user" /> {value.user?.name}
              </li>

              <li>
                <i className="fa fa-calendar" />{" "}
                {new Date(value.createdAt).toLocaleDateString("vi-VN")}
              </li>
            </ul>

            <span>
              <i className="fa fa-star" />
              <i className="fa fa-star" />
              <i className="fa fa-star" />
              <i className="fa fa-star" />
              <i className="fa fa-star-half-o" />
            </span>
          </div>

          <img
             src={`http://localhost:4000/public/images/${value.image}`}
            alt={value.title}
            style={{
              width: "100%",
              maxHeight: "auto",
              objectFit: "contain",
            }}
          />

          <p>{value.description}</p>

          <Link
            className="btn btn-primary"
            to={`/blog/detail/${value.id}`}
          >
            Read More
          </Link>
        </div>
      );
    });
  }

  return (
    <div className="col-sm-9">
      <div className="blog-post-area">
        <h2 className="title text-center">
          Latest From Our Blog
        </h2>

        {renderData()}
      </div>
    </div>
  );
}

export default BlogList;