import express from "express";
import Contact from "../models/Contact";
import mongoose from "mongoose";

// Get all contacts for the authenticated user (or all if admin)
export const getContacts = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    let contacts;

    // Admin can see all contacts, regular users only see their own
    if (userRole === "admin") {
      contacts = await Contact.find();
    } else {
      contacts = await Contact.find({ userId });
    }

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching contacts",
      error,
    });
  }
};

// Get a single contact by ID
export const getContact = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }

    let contact;

    // Admin can access any contact, users only their own
    if (userRole === "admin") {
      contact = await Contact.findById(id).populate("userId", "name email");
    } else {
      contact = await Contact.findOne({ _id: id, userId });
    }

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      data: contact,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching contact",
      error,
    });
  }
};

// Create a new contact
export const createContact = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const { name, email, phone, address, company, notes } = req.body;
    const userId = (req as any).user.id;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and phone are required",
      });
    }

    const contact = new Contact({
      name,
      email,
      phone,
      address,
      company,
      notes,
      userId,
    });

    await contact.save();

    res.status(201).json({
      success: true,
      message: "Contact created successfully",
      data: contact,
    });
  } catch (error) {
    console.error(error);
    if (error instanceof Error && error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        error: error.message,
      });
    }
    res.status(500).json({
      success: false,
      message: "Error creating contact",
      error,
    });
  }
};

// Update a contact
export const updateContact = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const { id } = req.params;
    const { name, email, phone, address, company, notes } = req.body;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }

    let contact;

    // Admin can update any contact, users only their own
    if (userRole === "admin") {
      contact = await Contact.findById(id);
    } else {
      contact = await Contact.findOne({ _id: id, userId });
    }

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    // Update fields
    if (name) contact.name = name;
    if (email) contact.email = email;
    if (phone) contact.phone = phone;
    if (address !== undefined) contact.address = address;
    if (company !== undefined) contact.company = company;
    if (notes !== undefined) contact.notes = notes;

    await contact.save();

    res.status(200).json({
      success: true,
      message: "Contact updated successfully",
      data: contact,
    });
  } catch (error) {
    console.error(error);
    if (error instanceof Error && error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Validation error",
        error: error.message,
      });
    }
    res.status(500).json({
      success: false,
      message: "Error updating contact",
      error,
    });
  }
};

// Delete a contact
export const deleteContact = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const { id } = req.params;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid contact ID",
      });
    }

    let contact;

    // Admin can delete any contact, users only their own
    if (userRole === "admin") {
      contact = await Contact.findByIdAndDelete(id);
    } else {
      contact = await Contact.findOneAndDelete({ _id: id, userId });
    }

    if (!contact) {
      return res.status(404).json({
        success: false,
        message: "Contact not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Contact deleted successfully",
      data: contact,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error deleting contact",
      error,
    });
  }
};

// Search contacts
export const searchContacts = async (
  req: express.Request,
  res: express.Response
) => {
  try {
    const { q } = req.query;
    const userId = (req as any).user.id;
    const userRole = (req as any).user.role;

    if (!q || typeof q !== "string") {
      return res.status(400).json({
        success: false,
        message: "Search query is required",
      });
    }

    const searchRegex = new RegExp(q, "i"); // Case-insensitive search

    let searchFilter: any = {
      $or: [
        { name: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { company: searchRegex },
      ],
    };

    // Add user filter for non-admin users
    if (userRole !== "admin") {
      searchFilter.userId = userId;
    }

    const contacts = await Contact.find(searchFilter);

    res.status(200).json({
      success: true,
      count: contacts.length,
      data: contacts,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error searching contacts",
      error,
    });
  }
};
