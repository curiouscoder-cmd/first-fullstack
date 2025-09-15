export default function ContactList({ contacts, onEdit, onDelete }) {
  if (contacts.length === 0) {
    return (
      <div className="card text-center py-16">
        <div className="mx-auto h-14 w-14 rounded-full bg-primary-50 text-primary-600 grid place-items-center mb-3">📇</div>
        <div className="text-gray-700 text-lg font-medium mb-1">No contacts yet</div>
        <div className="text-gray-500">Add your first contact to get started</div>
      </div>
    )
  }

  const initials = (name = '') => name.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase()

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">
        Contacts <span className="text-gray-500 font-normal">({contacts.length})</span>
      </h2>
      
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((contact) => (
          <div
            key={contact.id}
            className="group card hover:shadow-lg transition-all duration-200 border-gray-200 hover:border-primary-100"
          >
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-primary-100 text-primary-700 font-semibold grid place-items-center shadow-sm">
                {initials(contact.fullname)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-gray-900 truncate">
                    {contact.fullname}
                  </h3>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <button
                      onClick={() => onEdit(contact)}
                      className="px-2.5 py-1 rounded-md text-primary-700 hover:bg-primary-50 text-xs font-medium border border-primary-200"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(contact.id)}
                      className="px-2.5 py-1 rounded-md text-red-600 hover:bg-red-50 text-xs font-medium border border-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span className="text-sm">{contact.phoneNo}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span className="text-sm truncate">{contact.email}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
