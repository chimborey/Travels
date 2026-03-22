import React from 'react'
import ContactGet from './ContactGet'
import ContactDetail from './ContactDetail'

const ContactUs = () => {
  return (
    <section className='grid grid-cols-1 md:grid-cols-2 gap-6'>
      {/* get */}
      <ContactGet />
      {/* contact */}
      <ContactDetail />
    </section>
  )
}

export default ContactUs