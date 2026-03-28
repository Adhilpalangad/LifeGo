import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const rawData = localStorage.getItem('user');
    if (!rawData) {
      navigate('/');
      return;
    }
    setUser(JSON.parse(rawData).user || JSON.parse(rawData));
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/');
  };

  if (!user) return <div className="lifeos-root onboarding-root" style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>Loading Identity...</div>;

  const profile = user.role === 'student' ? user.studentProfile || {} : user.professionalProfile || {};

  return (
    <div className="lifeos-root onboarding-root" style={{ minHeight: '100vh', padding: '2rem' }}>
      <div className="bg-ambient" aria-hidden="true">
        <div className="bg-blob blob1" />
        <div className="bg-blob blob2" />
        <div className="grid-overlay" />
      </div>

      <div style={{ position: 'relative', zIndex: 10, maxWidth: '1000px', margin: '0 auto' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
          <div>
            <h1 className="hero-title" style={{ fontSize: '2rem', margin: 0 }}>Welcome back, {user.name}</h1>
            <p className="hero-subtitle" style={{ fontSize: '1rem', margin: 0 }}>Future Self System Online ✨</p>
          </div>
          <button onClick={handleLogout} className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Disconnect</button>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* AI Interface Mock */}
          <div className="feature-card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <h3 className="feature-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="status-dot" style={{ display: 'inline-block', position: 'static' }}></span> 
              Your Future Self
            </h3>
            <div style={{ flex: 1, background: 'rgba(0,0,0,0.3)', borderRadius: '8px', padding: '1rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', minHeight: '300px' }}>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontStyle: 'italic', marginBottom: 'auto' }}>
                "I've reviewed your profile. Given your recent focus on {profile.goals || profile.careerGoals || 'growth'}, let's strategize."
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                <input type="text" placeholder="Talk to your future self..." className="glass-input" style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff' }} disabled />
                <button className="btn-primary" style={{ padding: '0.8rem 1.5rem' }} disabled>Send</button>
              </div>
            </div>
          </div>

          {/* User Data Dashboard */}
          <div className="feature-card">
            <h3 className="feature-title">Diagnostic Profile: {user.role.toUpperCase()}</h3>
            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div style={dataRowStyle}>
                <span style={labelStyle}>Email</span>
                <span style={valStyle}>{user.email}</span>
              </div>
              
              {Object.entries(profile).map(([key, value]) => {
                if (!value || key === '_id') return null;
                const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                return (
                  <div key={key} style={dataRowStyle}>
                    <span style={labelStyle}>{formattedKey}</span>
                    <span style={valStyle}>{Array.isArray(value) ? value.join(', ') : String(value)}</span>
                  </div>
                );
              })}

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

const dataRowStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  paddingBottom: '0.5rem',
  borderBottom: '1px solid rgba(255,255,255,0.05)',
  alignItems: 'center'
};
const labelStyle = { color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem' };
const valStyle = { color: '#fff', fontSize: '1rem', fontWeight: 500, textAlign: 'right', maxWidth: '60%' };
