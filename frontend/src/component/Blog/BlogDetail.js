import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { api } from "../../api";
import Comment from "./Comment";
import ListComment from "./ListComment";

function BlogDetail() {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [listComment, setListComment] = useState([]);
  const [idRep, setIdRep] = useState(0);

  useEffect(() => {
    api
      .get(`/blog/detail/${id}`)
      .then((res) => {
        setData(res.data.data);
      })
      .catch((err) => {
        console.log("Lỗi API:", err);
      });

    // lấy comment riêng
    api
      .get(`/blog/deltail/comment/${id}`)
      .then((res) => {
        setListComment(res.data.data || []);
      })
      .catch((err) => {
        console.log("Lỗi comment:", err);
      });

  }, [id]);

  // thêm comment mới sau khi submit
  const getCmt = (newComment) => {
    setListComment((prev) => [...prev, newComment]);
  };

  // reply comment
  const handleReply = (commentId) => {
    setIdRep(commentId);
  };

  if (!data) {
    return (
      <div className="col-sm-9">
        <h3>Đang tải dữ liệu...</h3>
      </div>
    );
  }

  return (
    <div className="col-sm-9">

      <div className="blog-post-area">
        <h2 className="title text-center">
          Chi Tiết Bài Viết
        </h2>

        <div className="single-blog-post">

          <h3>{data.title}</h3>

          <div className="post-meta">
            <ul>
              <li>
                <i className="fa fa-user" />
                {" "}
                {data.user?.name}
              </li>

              <li>
                <i className="fa fa-calendar" />
                {" "}
                {new Date(data.createdAt).toLocaleDateString("vi-VN")}
              </li>
            </ul>
          </div>

          <img
            src={`http://localhost:4000/public/images/${data.image}`}
            alt={data.title}
            style={{
              width: "100%",
              maxHeight: "500px",
              objectFit: "cover",
            }}
          />

          <br />
          <br />

          <p>{data.description}</p>

          <br />

          <p>{data.content}</p>

        </div>
      </div>

      {/* COMMENTS */}

      <div className="response-area">
        <h2>
          {listComment.length} RESPONSES
        </h2>

        <ListComment
          listComment={listComment}
          onReplay={handleReply}
        />

        <Comment
          idBlog={id}
          getCmt={getCmt}
          idRep={idRep}
        />
      </div>

    </div>
  );
}

export default BlogDetail;