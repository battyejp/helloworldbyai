import { useState } from 'react'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Thank you ${formData.name}! Your message has been received. (This is just a demo)`)
    setFormData({ name: '', email: '', message: '' })
  }

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
  return (
    <div className="app">
      <header className="header">
        <nav className="nav">
          <div className="logo">
            <h2>AI Hello World</h2>
          </div>
          <ul className="nav-links">
            <li><button onClick={() => scrollToSection('home')} className="nav-link">Home</button></li>
            <li><button onClick={() => scrollToSection('about')} className="nav-link">About</button></li>
            <li><button onClick={() => scrollToSection('features')} className="nav-link">Features</button></li>
            <li><button onClick={() => scrollToSection('contact')} className="nav-link">Contact</button></li>
          </ul>
        </nav>
      </header>

      <main className="main-content">
        <section id="home" className="hero-section">
          <div className="hero-content">
            <h1 className="hero-title">Welcome to AI Hello World</h1>
            <p className="hero-subtitle">
              A modern React application showcasing the power of AI-assisted development
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => scrollToSection('about')}>Get Started</button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('features')}>Learn More</button>
            </div>
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="container">
            <h2>About This Project</h2>
            <p>
              This project demonstrates modern web development practices using React, Vite, and AI assistance.
              It's designed to be a foundation for building more complex applications while maintaining
              clean code and best practices.
            </p>
            <div className="features-grid">
              <div className="feature-card">
                <h3>⚡ Lightning Fast</h3>
                <p>Built with Vite for incredibly fast development and build times</p>
              </div>
              <div className="feature-card">
                <h3>🎯 Modern React</h3>
                <p>Uses the latest React 19 features and best practices</p>
              </div>
              <div className="feature-card">
                <h3>🤖 AI-Powered</h3>
                <p>Developed with AI assistance for optimal code quality</p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="features-section">
          <div className="container">
            <h2>Key Features</h2>
            <ul className="features-list">
              <li>✅ Responsive design that works on all devices</li>
              <li>✅ Dark and light theme support</li>
              <li>✅ Modern CSS with smooth animations</li>
              <li>✅ ESLint integration for code quality</li>
              <li>✅ GitHub Actions for CI/CD</li>
              <li>✅ Optimized for performance</li>
            </ul>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="container">
            <h2>Get In Touch</h2>
            <p>Have questions or want to collaborate? Feel free to reach out!</p>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your.email@example.com"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Your message..."
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">Send Message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 AI Hello World. Built with React and AI assistance.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
