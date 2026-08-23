import { Op } from "sequelize";
import { Comment, User, Post } from "../../DB/model/index.js";



// C1: Create a bulk of Comments
export const bulkCreateComments = async (comments) => {
  return Comment.bulkCreate(comments);
};

// C2: Update the content of a specific comment by its ID, only the owner can perform this action
export const updateComment = async (commentId, userId, content) => {
  const comment = await Comment.findByPk(commentId);
  if (!comment) {
    throw new Error("comment not found.", { cause: { status: 404 } });
  }
  if (comment.userId != userId) {
    throw new Error("You are not authorized to update this comment.", { cause: { status: 403 } });
  }
  comment.content = content;
  await comment.save();
  return comment;
};

// C3: find a comment for a specific post, user and content, otherwise create it
export const findOrCreateComment = async (postId, userId, content) => {
  const [comment, created] = await Comment.findOrCreate({
    where: { postId, userId, content },
  });
  return { comment, created };
};

// C4: Retrieve all comments that contain a specific word (use find and count)
export const searchComments = async (word) => {
  const { count, rows } = await Comment.findAndCountAll({
    where: { content: { [Op.like]: `%${word}%` } },
  });
  if (!count) {
    throw new Error("no comments found.", { cause: { status: 404 } });
  }
  return { count, comments: rows };
};

// C5: Retrieve the 3 most recent comments for a specific post
export const getNewestComments = async (postId) => {
  return Comment.findAll({
    where: { postId },
    order: [["createdAt", "DESC"]],
    limit: 3,
  });
};

// C6: Get a specific Comment by PK with User and Post information
export const getCommentDetails = async (id) => {
  const comment = await Comment.findByPk(id, {
    include: [
      { model: User, as: "user", attributes: ["id", "name", "email"] },
      { model: Post, as: "post", attributes: ["id", "title", "content"] },
    ],
  });
  if (!comment) {
    throw new Error("no comment found", { cause: { status: 404 } });
  }
  return comment;
};