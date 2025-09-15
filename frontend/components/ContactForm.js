import { useState, useEffect } from 'react'

export default function ContactForm({ contact, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    fullname: '',
    phoneNo: '',
    email: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (contact) {
      setFormData({
        fullname: contact.fullname || '',
        phoneNo: contact.phoneNo || '',
        email: contact.email || ''
      })
    }
  }, [contact])

  const validate = () => {
    const e = {}
    if (!formData.fullname.trim()) e.fullname = 'Full name is required'
    if (!/^\d{10}$/.test(formData.phoneNo)) e.phoneNo = 'Phone must be exactly 10 digits'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Please enter a valid email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit(formData)
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-1 text-gray-900">
        {contact ? 'Edit Contact' : 'Add Contact'}
      </h2>
      <p className="text-sm text-gray-500 mb-6">Fields with * are required</p>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label htmlFor="fullname" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
            className={`input-field ${errors.fullname ? 'border-red-400 focus:ring-red-500' : ''}`}
            placeholder="e.g. Priya Sharma"
            maxLength={20}
          />
          {errors.fullname && <p className="mt-1 text-xs text-red-600">{errors.fullname}</p>}
        </div>

        <div>
          <label htmlFor="phoneNo" className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <div className="relative">
            <input
              type="tel"
              id="phoneNo"
              name="phoneNo"
              value={formData.phoneNo}
              onChange={handleChange}
              className={`input-field pr-10 ${errors.phoneNo ? 'border-red-400 focus:ring-red-500' : ''}`}
              placeholder="1234567890"
              maxLength={10}
            />
            <span className="absolute inset-y-0 right-3 grid place-items-center text-gray-400">📱</span>
          </div>
          {errors.phoneNo && <p className="mt-1 text-xs text-red-600">{errors.phoneNo}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email Address *
          </label>
          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`input-field pr-10 ${errors.email ? 'border-red-400 focus:ring-red-500' : ''}`}
              placeholder="name@company.com"
              maxLength={50}
            />
            <span className="absolute inset-y-0 right-3 grid place-items-center text-gray-400">✉️</span>
          </div>
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div className="sm:col-span-2 flex gap-3 pt-2">
          <button type="submit" className="btn-primary flex-1">
            {contact ? 'Save Changes' : 'Add Contact'}
          </button>
          <button type="button" onClick={onCancel} className="btn-secondary flex-1">
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
