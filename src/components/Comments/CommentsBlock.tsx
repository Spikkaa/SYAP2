import { useState } from "react";
import { useComments } from "../../context/CommentsContext";
import { useAuth } from "../../context/AuthContext";
import AuthModal from "../AuthModal/AuthModal";
import "./comments.css";

const CommentsBlock = ({ artId }: { artId: number }) => {
  const { addComment, getCommentsByArt } = useComments();
  const { user } = useAuth();

  const [text, setText] = useState("");
  const [showAuth, setShowAuth] = useState(false);

  const comments = getCommentsByArt(artId);

  const handleSend = () => {
    if (!user) {
      setShowAuth(true);
      return;
    }

    addComment({
      id: artId,
      user: user.name,
      text,
      date: new Date().toISOString(),
    });

    setText("");
  };

  return (
    <div className="comments">
      <h3 className="comments__title">Comments</h3>

      <div className="comments__list">
        {comments.map((c, i) => (
          <div key={i} className="comment">
            <div className="comment__avatar">{c.user[0].toUpperCase()}</div>

            <div className="comment__body">
              <div className="comment__user">{c.user}</div>
              <div className="comment__text">{c.text}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="comments__form">
        <textarea
          className="comments__input"
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="comments__actions">
          <button className="comments__cancel">Cancel</button>
          <button className="comments__send" onClick={handleSend}>
            Send comment
          </button>
        </div>
      </div>

      {showAuth && <AuthModal close={() => setShowAuth(false)} />}
    </div>
  );
};

export default CommentsBlock;
