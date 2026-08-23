import { Router } from "express";
import { successResponse } from "../../common/index.js";
import { signup, createOrUpdate, findByEmail, findByIdExcludeRole } from "./user.service.js";

const router = Router();

// A: Solution:

//A1: POST /users/signup
router.post("/signup", async (req, res) => {
  await signup(req.body);
  return successResponse(res, 201, { message: "User added successfully." });
});

//A2: PUT /users/:id
router.put("/:id", async (req, res) => {
  await createOrUpdate(req.params.id, req.body);
  return successResponse(res, 200, { message: "User created or updated successfully" });
});

//A3: GET /users/by-email
router.get("/by-email", async (req, res) => {
  const user = await findByEmail(req.query.email);
  return successResponse(res, 200, { user });
});

//A4: GET /users/:id
router.get("/:id", async (req, res) => {
  const user = await findByIdExcludeRole(req.params.id);
  return successResponse(res, 200, user);
});

export default router;