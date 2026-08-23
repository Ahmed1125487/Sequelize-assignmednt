import { sequelize } from "../../DB/connection.db.js";
import { Post, User, Comment } from "../../DB/model/index.js";


//B1: Create new Post (using new instance and save)
export const createPost = async (inputs) => {
  const { title, content, userId } = inputs;
  const post = new Post({ title, content, userId });
  await post.save();
  return post;
};

//B2: Delete a post by its id, only the owner can perform this action
export const deletePost = async (postId, userId) => {
  const post = await Post.findByPk(postId);
  if (!post) {
    throw new Error("Post not found.", { cause: { status: 404 } });
  }
  if (post.userId != userId) {
    throw new Error("You are not authorized to delete this post.", { cause: { status: 403 } });
  }
  await post.destroy();
  return post;
};

//B3: Retrieve all posts with the user who created each post and the associated comments
export const getPostsWithDetails = async () => {
  return Post.findAll({
    attributes: ["id", "title"],
    include: [
      { model: User, as: "user", attributes: ["id", "name"] },
      { model: Comment, as: "comments", attributes: ["id", "content"] },
    ],
  });
};

//B4: Retrieve all posts and count the number of comments associated with each post
export const getPostsWithCommentCount = async () => {
  return Post.findAll({
    attributes: [
      "id",
      "title",
      [sequelize.fn("COUNT", sequelize.col("comments.id")), "commentCount"],
    ],
    include: [{ model: Comment, as: "comments", attributes: [] }],
    group: ["Post.id"],
  });
};