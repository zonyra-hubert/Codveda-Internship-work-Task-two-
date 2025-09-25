import React, { useState, useEffect } from "react";
import { contactAPI } from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import ContactCard from "./ContactCard";
import ContactForm from "./ContactForm";

interface Contact {
  _id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  company?: string;
  notes?: string;
  userId?: string;
  createdAt: string;
  updatedAt: string;
}

const ContactList: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredContacts, setFilteredContacts] = useState<Contact[]>([]);

  const { user, logout } = useAuth();

  useEffect(() => {
    fetchContacts();
  }, []);

  useEffect(() => {
    // Filter contacts based on search term
    if (searchTerm.trim() === "") {
      setFilteredContacts(contacts);
    } else {
      const filtered = contacts.filter(
        (contact) =>
          contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
          contact.phone.includes(searchTerm) ||
          (contact.company &&
            contact.company.toLowerCase().includes(searchTerm.toLowerCase()))
      );
      setFilteredContacts(filtered);
    }
  }, [contacts, searchTerm]);

  const fetchContacts = async () => {
    try {
      setLoading(true);
      const response = await contactAPI.getContacts();
      if (response.success) {
        setContacts(response.data);
      } else {
        setError(response.message || "Failed to fetch contacts");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch contacts");
      if (err instanceof Error && err.message.includes("401")) {
        logout();
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddContact = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const handleEditContact = (contact: Contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleDeleteContact = async (contactId: string) => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await contactAPI.deleteContact(contactId);
        setContacts(contacts.filter((contact) => contact._id !== contactId));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to delete contact"
        );
      }
    }
  };

  const handleFormSubmit = async (
    contactData: Omit<Contact, "_id" | "userId" | "createdAt" | "updatedAt">
  ) => {
    try {
      if (editingContact) {
        const response = await contactAPI.updateContact(
          editingContact._id,
          contactData
        );
        if (response.success) {
          setContacts(
            contacts.map((contact) =>
              contact._id === editingContact._id ? response.data : contact
            )
          );
        }
      } else {
        const response = await contactAPI.createContact(contactData);
        if (response.success) {
          setContacts([response.data, ...contacts]);
        }
      }
      setShowForm(false);
      setEditingContact(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save contact");
    }
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Contacts</h1>
              <p className="text-gray-600">
                Welcome back, {user?.name}!{" "}
                {user?.role === "admin" && "(Admin)"}
              </p>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={handleAddContact}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
              >
                Add Contact
              </button>
              <button
                onClick={logout}
                className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-md">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
            <button
              onClick={() => setError("")}
              className="float-right text-red-700 hover:text-red-900"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Contact Form Modal */}
      {showForm && (
        <ContactForm
          contact={editingContact}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
        />
      )}

      {/* Contacts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {filteredContacts.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">
              {searchTerm
                ? "No contacts found matching your search."
                : "No contacts yet. Add your first contact!"}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContacts.map((contact) => (
              <ContactCard
                key={contact._id}
                contact={contact}
                onEdit={handleEditContact}
                onDelete={handleDeleteContact}
                showOwner={user?.role === "admin"}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactList;
