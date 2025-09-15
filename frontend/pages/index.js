import { useState, useEffect } from 'react'
import axios from 'axios'
import ContactForm from '../components/ContactForm'
import ContactList from '../components/ContactList'
import toast from 'react-hot-toast'

export default function Home() {
  const [contacts, setContacts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingContact, setEditingContact] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetchContacts()
  }, [])

  const fetchContacts = async () => {
    try {
      const response = await axios.get('/api/contacts')
      setContacts(response.data)
    } catch (error) {
      console.error('Error fetching contacts:', error)
      toast.error('Failed to load contacts')
    } finally {
      setLoading(false)
    }
  }

  const handleAddContact = async (contactData) => {
    try {
      await axios.post('/api/contacts', contactData)
      await fetchContacts()
      setShowForm(false)
      toast.success('Contact added')
    } catch (error) {
      console.error('Error adding contact:', error)
      toast.error('Phone number or email already exists')
    }
  }

  const handleEditContact = async (id, contactData) => {
    try {
      await axios.patch(`/api/contacts/${id}`, contactData)
      await fetchContacts()
      setEditingContact(null)
      toast.success('Contact updated')
    } catch (error) {
      console.error('Error updating contact:', error)
      toast.error('Error updating contact')
    }
  }

  const handleDeleteContact = async (id) => {
    if (window.confirm('Are you sure you want to delete this contact?')) {
      try {
        await axios.delete(`/api/contacts/${id}`)
        await fetchContacts()
        toast.success('Contact deleted')
      } catch (error) {
        console.error('Error deleting contact:', error)
        toast.error('Error deleting contact')
      }
    }
  }

  const filtered = contacts.filter(c =>
    c.fullname.toLowerCase().includes(query.toLowerCase()) ||
    c.email.toLowerCase().includes(query.toLowerCase()) ||
    c.phoneNo.includes(query)
  )

  if (loading) {
    return (
      <div className="min-h-[50vh] bg-gray-50 flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading contacts...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Actions Bar */}
        <div className="mb-6 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="input-field pl-10"
              placeholder="Search by name, email or phone"
            />
            <span className="absolute inset-y-0 left-3 grid place-items-center text-gray-400">🔎</span>
          </div>
          <button onClick={() => setShowForm(true)} className="btn-primary self-start">
            + Add New Contact
          </button>
        </div>

        {/* Contact Form Modal */}
        {(showForm || editingContact) && (
          <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/40" onClick={() => { setShowForm(false); setEditingContact(null); }} />
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-xl border border-gray-200">
                <ContactForm
                  contact={editingContact}
                  onSubmit={editingContact ?
                    (data) => handleEditContact(editingContact.id, data) :
                    handleAddContact
                  }
                  onCancel={() => {
                    setShowForm(false)
                    setEditingContact(null)
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Contacts List */}
        <ContactList
          contacts={filtered}
          onEdit={setEditingContact}
          onDelete={handleDeleteContact}
        />
      </div>
    </div>
  )
}
