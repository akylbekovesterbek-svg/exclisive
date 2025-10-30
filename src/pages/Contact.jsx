import React, { useState } from 'react'

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    alert('Thank you for your message! We will get back to you soon.');
    // Reset form
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Contact Us</h1>
      <p>Have questions or feedback? We'd love to hear from you. Fill out the form below and we'll get back to you as soon as possible.</p>
      
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '30px' }}>
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Get in Touch</h2>
          <div style={{ marginBottom: '20px' }}>
            <h3>Address</h3>
            <p>111 Bijoy sarani, Dhaka, DH 1515, Bangladesh</p>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <h3>Phone</h3>
            <p>+88015-88888-9999</p>
          </div>
          
          <div style={{ marginBottom: '20px' }}>
            <h3>Email</h3>
            <p>exclusive@gmail.com</p>
          </div>
          
          <div>
            <h3>Business Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
            <p>Saturday: 10:00 AM - 4:00 PM</p>
            <p>Sunday: Closed</p>
          </div>
        </div>
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2>Send us a Message</h2>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="name" style={{ display: 'block', marginBottom: '5px' }}>Name</label>
              <input 
                type="text" 
                id="name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
                required 
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="email" style={{ display: 'block', marginBottom: '5px' }}>Email</label>
              <input 
                type="email" 
                id="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
                required 
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="subject" style={{ display: 'block', marginBottom: '5px' }}>Subject</label>
              <input 
                type="text" 
                id="subject" 
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
                required 
              />
            </div>
            
            <div style={{ marginBottom: '15px' }}>
              <label htmlFor="message" style={{ display: 'block', marginBottom: '5px' }}>Message</label>
              <textarea 
                id="message" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows="5" 
                style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }} 
                required 
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              style={{ backgroundColor: '#DB4444', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
