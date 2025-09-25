import express from "express";
import {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
  searchContacts,
} from "../Controllers/contactController";
import { authenticateToken } from "../middleware/auth";

const router = express.Router();

// Apply authentication middleware to all contact routes
router.use(authenticateToken);

// GET /api/contacts/search?q=searchterm
router.get("/search", searchContacts);

// GET /api/contacts
router.get("/", getContacts);

// GET /api/contacts/:id
router.get("/:id", getContact);

// POST /api/contacts
router.post("/", createContact);

// PUT /api/contacts/:id
router.put("/:id", updateContact);

// DELETE /api/contacts/:id
router.delete("/:id", deleteContact);

export default router;
