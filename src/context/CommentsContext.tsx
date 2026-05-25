import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface Comment {
  id: number;
  user: string;
  text: string;
  date: string;
}

interface CommentsContextType {
  comments: Comment[];
  addComment: (comment: Comment) => void;
  getCommentsByArt: (id: number) => Comment[];
}

const CommentsContext = createContext<CommentsContextType | null>(null);

export const CommentsProvider = ({ children }: { children: ReactNode }) => {
  const [comments, setComments] = useState<Comment[]>(() => {
    const saved = localStorage.getItem("comments");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  const addComment = (comment: Comment) => {
    setComments((prev) => [...prev, comment]);
  };

  const getCommentsByArt = (id: number) => {
    return comments.filter((c) => c.id === id);
  };

  return (
    <CommentsContext.Provider value={{ comments, addComment, getCommentsByArt }}>
      {children}
    </CommentsContext.Provider>
  );
};

export const useComments = () => {
  const ctx = useContext(CommentsContext);
  if (!ctx) throw new Error("useComments must be used inside CommentsProvider");
  return ctx;
};
