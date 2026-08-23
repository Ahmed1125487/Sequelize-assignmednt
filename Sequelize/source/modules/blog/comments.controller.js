import { Router } from "express";
import { successResponse } from "../../common/index.js";
import {
  bulkCreateComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
} from "./comments.service.js";

const router = Router();

// C1: POST /comments
router.post("/", async (req, res) => {
  await bulkCreateComments(req.body.comments);
  return successResponse(res, 201, { message: "comments created." });
});

// C2: PATCH /comments/:commentId
router.patch("/:commentId", async (req, res) => {
  await updateComment(req.params.commentId, req.body.userId, req.body.content);
  return successResponse(res, 200, { message: "Comment updated." });
});

// C3: POST /comments/find-or-create
router.post("/find-or-create", async (req, res) => {
  const { postId, userId, content } = req.body;
  const result = await findOrCreateComment(postId, userId, content);
  return successResponse(res, 200, result);
});

// C4: GET /comments/search
router.get("/search", async (req, res) => {
  const result = await searchComments(req.query.word);
  return successResponse(res, 200, result);
});

// C5: GET /comments/newest/:postId
router.get("/newest/:postId", async (req, res) => {
  const comments = await getNewestComments(req.params.postId);
  return successResponse(res, 200, comments);
});

// C6: GET /comments/details/:id
router.get("/details/:id", async (req, res) => {
  const comment = await getCommentDetails(req.params.id);
  return successResponse(res, 200, comment);
});

export default router;