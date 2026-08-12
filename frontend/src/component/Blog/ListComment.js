function ListComment({ listComment, onReplay }) {

  const getAvatar = (avatar) => {
    try {
      return JSON.parse(avatar)[0];
    } catch {
      return avatar;
    }
  };

  const renderComments = () => {

    if (!listComment || listComment.length === 0) {
      return <p>Chưa có bình luận nào!</p>;
    }

    return listComment.map((item) => (

      <div key={item.id}>

        {/* Comment cha */}

        <li className="media">

          <a className="pull-left" href="#">

            <img
              className="media-object"
              src={`http://localhost:4000/public/images/${getAvatar(item.user?.avatar)}`}
              alt={item.user?.name}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/50";
              }}
              style={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                objectFit: "cover",
                border: "1px solid #ccc",
              }}
            />

          </a>

          <div className="media-body">

            <ul className="sinlge-post-meta">

              <li>
                <i className="fa fa-user" />{" "}
                {item.user?.name}
              </li>

              <li>
                <i className="fa fa-clock-o" />{" "}
                {new Date(
                  item.createdAt
                ).toLocaleString("vi-VN")}
              </li>

            </ul>

            <p>{item.content}</p>

            <a
              className="btn btn-primary"
              href="#cmt"
              onClick={() => onReplay(item.id)}
            >
              <i className="fa fa-reply" /> Reply
            </a>

          </div>

        </li>

        {/* Comment con */}

        {item.replies &&
          item.replies.length > 0 &&
          item.replies.map((reply) => (

            <li
              className="media second-media"
              key={reply.id}
            >

              <a
                className="pull-left"
                href="#"
              >

                <img
                  className="media-object"
                  src={`http://localhost:4000/public/images/${getAvatar(reply.user?.avatar)}`}
                  alt={reply.user?.name}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/50";
                  }}
                  style={{
                    width: 50,
                    height: 50,
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "1px solid #ccc",
                  }}
                />

              </a>

              <div className="media-body">

                <ul className="sinlge-post-meta">

                  <li>
                    <i className="fa fa-user" />{" "}
                    {reply.user?.name}
                  </li>

                  <li>
                    <i className="fa fa-clock-o" />{" "}
                    {new Date(
                      reply.createdAt
                    ).toLocaleString("vi-VN")}
                  </li>

                </ul>

                <p>{reply.content}</p>

                <a
                  className="btn btn-primary"
                  href="#cmt"
                  onClick={() =>
                    onReplay(reply.id)
                  }
                >
                  <i className="fa fa-reply" /> Reply
                </a>

              </div>

            </li>

          ))}

      </div>

    ));
  };

  return (
    <ul className="media-list">
      {renderComments()}
    </ul>
  );
}

export default ListComment;