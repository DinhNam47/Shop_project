import { useState } from "react";
import { api } from "../../api";

function Comment({ idBlog, getCmt, idRep }) {
  const [input, setInput] = useState({
    comment: "",
  });

  const [error, setError] = useState({});
  const [success, setSuccess] = useState("");

  const token = localStorage.getItem("token");

  const handleInput = (e) => {
    const { name, value } = e.target;

    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError({});
    setSuccess("");
  };

  const validate = () => {
    let errors = {};
    let flag = true;

    if (!token) {
      alert("Vui lòng đăng nhập");
      flag = false;
    }

    if (!input.comment.trim()) {
      errors.comment = "Vui lòng nhập bình luận";
      flag = false;
    }

    setError(errors);

    return flag;
  };

  const handleComment = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const body = {
        blogId: Number(idBlog),
        content: input.comment,
      };

      if (idRep) {
        body.parentId = Number(idRep);
      }

      const res = await api.post(
        "blog/comment/create",
        body,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setSuccess("Bình luận thành công");
      setInput({ comment: "" });

      getCmt(res.data.data);

    } catch (err) {
      console.log(err);

      alert(
        err?.response?.data?.message ||
        "Có lỗi xảy ra"
      );
    }
  };

  return (
    <div className="replay-box">
      <div className="row">
        <div className="col-sm-12">

          <h2>
            {idRep
              ? "Reply Comment"
              : "Leave a Comment"}
          </h2>

          <form id="cmt" onSubmit={handleComment}>
            <div className="text-area">

              <div className="blank-arrow">
                <label>
                  {idRep
                    ? "Reply"
                    : "Comment"}
                </label>
              </div>

              <span>*</span>

              <textarea
                name="comment"
                rows={8}
                value={input.comment}
                onChange={handleInput}
              />

              {error.comment && (
                <p style={{ color: "red" }}>
                  {error.comment}
                </p>
              )}

              {success && (
                <p style={{ color: "green" }}>
                  {success}
                </p>
              )}

              <button
                type="submit"
                className="btn btn-primary"
              >
                Post Comment
              </button>

            </div>
          </form>

        </div>
      </div>
    </div>
  );
}

export default Comment;