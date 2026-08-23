import { Router } from "express";
import { successResponse } from "../../common/index.js";
import {
  createPost,
  deletePost,
  getPostsWithDetails,
  getPostsWithCommentCount,
} from "./posts.service.js";

const router = Router();



//B1: POST /posts
router.post("/", async (req, res) => {
  await createPost(req.body);
  return successResponse(res, 201, { message: "Post created successfully." });
});

//B2: DELETE /posts/:postId
router.delete("/:postId", async (req, res) => {
  await deletePost(req.params.postId, req.body.userId);
  return successResponse(res, 200, { message: "Post deleted." });
});

//B3: GET /posts/details
router.get("/details", async (req, res) => {
  const posts = await getPostsWithDetails();
  return successResponse(res, 200, posts);
});

//B4: GET /posts/comment-count
router.get("/comment-count", async (req, res) => {
  const posts = await getPostsWithCommentCount();
  return successResponse(res, 200, posts);
});

export default router;