import React from 'react'

const values = [
  { title: 'Customer First', description: 'We build tools that solve real, everyday problems.' },
  { title: 'Transparency', description: 'Clear pricing, open roadmaps, and honest communication.' },
  { title: 'Speed & Quality', description: 'We ship fast without compromising reliability.' },
]

const team = [
  { name: 'Alex Morgan', role: 'Founder & CEO', image: 'https://placeholder.com' },
  { name: 'Jordan Lee', role: 'Head of Engineering', image: 'https://placeholder.com' },
  { name: 'Taylor Kim', role: 'Lead Designer', image: 'https://placeholder.com' },
]

export default function AboutPage() {
  return (
    <main style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <section style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1>About Our Company</h1>
        <p style={{ fontSize: '1.2rem', color: '#555', maxWidth: '650px', margin: '0 auto' }}>
          We are on a mission to simplify workflows and help teams build better software faster.
        </p>
      </section>

      <section style={{ marginBottom: '4rem' }}>
        <h2>Our Core Values</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {values.map((item) => (
            <div key={item.title} style={{ padding: '1.5rem', border: '1px solid #eaeaea', borderRadius: '8px' }}>
              <h3>{item.title}</h3>
              <p style={{ color: '#666' }}>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2>Meet the Team</h2>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          {team.map((member) => (
            <div key={member.name} style={{ textAlign: 'center' }}>
              <img
                src={member.image}
                alt={member.name}
                style={{ width: '120px', height: '120px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <h4 style={{ margin: '0.5rem 0 0.25rem' }}>{member.name}</h4>
              <p style={{ margin: 0, color: '#777', fontSize: '0.9rem' }}>{member.role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
