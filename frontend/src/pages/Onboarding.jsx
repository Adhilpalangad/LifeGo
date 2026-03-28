import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [fd, setFd] = useState({
    role: '', name: '', email: '', password: '',
    // Student
    currentClass: '', goals: '', learningStyle: '', productivityLevel: '', studyHabits: '', emotionalState: '', stressors: '', sleepQuality: 5, biggestRoadblock: '', idealFuture: '',
    // Professional
    profession: '', industry: '', currentRole: '', experienceLevel: '', workType: '', careerGoals: '', workingHabits: '', workLifeBalance: '', burnoutLevel: 5, biggestStressor: '',
  });

  const updateFd = (field, value) => setFd({ ...fd, [field]: value });

  const nextStep = () => { setError(''); setStep(s => s + 1); };
  const prevStep = () => { setError(''); setStep(s => Math.max(1, s - 1)); };

  const selectRole = (role) => {
    updateFd('role', role);
    setTimeout(nextStep, 300);
  };

  const handleRegister = async () => {
    if (!fd.name || !fd.email || !fd.password) { setError('Please fill in essential details.'); return; }
    setLoading(true); setError('');
    
    const payload = {
      name: fd.name, email: fd.email, password: fd.password, role: fd.role,
    };

    if (fd.role === 'student') {
      payload.studentProfile = {
        currentClass: fd.currentClass, goals: fd.goals, learningStyle: fd.learningStyle,
        productivityLevel: fd.productivityLevel, studyHabits: fd.studyHabits, emotionalState: fd.emotionalState,
        stressors: fd.stressors, sleepQuality: fd.sleepQuality, biggestRoadblock: fd.biggestRoadblock, idealFuture: fd.idealFuture
      };
    } else if (fd.role === 'professional') {
      payload.professionalProfile = {
        profession: fd.profession, industry: fd.industry, currentRole: fd.currentRole, experienceLevel: fd.experienceLevel,
        workType: fd.workType, careerGoals: fd.careerGoals, workingHabits: fd.workingHabits, workLifeBalance: fd.workLifeBalance,
        burnoutLevel: fd.burnoutLevel, biggestStressor: fd.biggestStressor, sleepQuality: fd.sleepQuality
      };
    }

    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify({ user: data.user }));
        navigate('/dashboard'); 
      } else setError(data.message || 'Registration failed');
    } catch (err) {
      setError('Server error.');
    } finally { setLoading(false); }
  };

  const renderInput = (field, placeholder, type = "text") => (
    <input type={type} placeholder={placeholder} className="glass-input" style={inputStyle} value={fd[field]} onChange={e => updateFd(field, e.target.value)} onKeyDown={e => e.key === 'Enter' && nextStep()} />
  );

  return (
    <div className="lifeos-root onboarding-root" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem 0' }}>
      <div className="bg-ambient" aria-hidden="true"><div className="bg-blob blob1"/><div className="bg-blob blob2"/><div className="grid-overlay"/></div>

      {step > 1 && !loading && (
        <button onClick={prevStep} className="nav-cta" style={{ position: 'absolute', top: '2rem', left: '2rem', border: 'none', background: 'transparent' }}><ArrowLeft size={20} /> Back</button>
      )}

      <div className="onboarding-container" style={{ position: 'relative', zIndex: 10, maxWidth: '600px', width: '100%', textAlign: 'center' }}>
        <AnimatePresence mode="wait">
          
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
              <h2 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to LifeOS.</h2>
              <p className="hero-subtitle" style={{ marginBottom: '3rem' }}>How do you spend most of your days?</p>
              <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
                <button className={`feature-card ${fd.role === 'student' ? 'selected' : ''}`} onClick={() => selectRole('student')} style={{ cursor: 'pointer', textAlign: 'left', border: fd.role === 'student' ? '1px solid rgba(255,255,255,0.4)' : '' }}>
                  <div className="feature-icon" style={{ fontSize: '2rem' }}>🧑‍🎓</div>
                  <h3 className="feature-title">I'm a Student</h3>
                </button>
                <button className={`feature-card ${fd.role === 'professional' ? 'selected' : ''}`} onClick={() => selectRole('professional')} style={{ cursor: 'pointer', textAlign: 'left', border: fd.role === 'professional' ? '1px solid rgba(255,255,255,0.4)' : '' }}>
                  <div className="feature-icon" style={{ fontSize: '2rem' }}>💼</div>
                  <h3 className="feature-title">I'm a Professional</h3>
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && fd.role === 'student' && (
            <motion.div key="s2-student" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }} transition={{ duration: 0.3 }}>
              <h2 className="hero-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Academic Profile</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {renderInput('currentClass', 'Current Class / Degree (e.g., BSc CS 2nd Year)')}
                {renderInput('goals', 'Primary Academic Goals')}
                {renderInput('idealFuture', 'Ideal Future State (e.g., Software Engineer at Google)')}
              </div>
              <button className="btn-primary" onClick={nextStep} style={{ width: '100%', justifyContent: 'center' }}>Continue <ChevronRight size={18} /></button>
            </motion.div>
          )}

          {step === 3 && fd.role === 'student' && (
            <motion.div key="s3-student" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="hero-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Study Habits</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                <select className="glass-input" style={inputStyle} value={fd.learningStyle} onChange={e => updateFd('learningStyle', e.target.value)}>
                  <option value="" disabled style={{color: '#000'}}>Learning Style...</option>
                  <option value="Visual" style={{color: '#000'}}>Visual (Images, Diagrams)</option>
                  <option value="Auditory" style={{color: '#000'}}>Auditory (Listening, Discussing)</option>
                  <option value="Hands-on" style={{color: '#000'}}>Hands-on (Doing, Practicing)</option>
                </select>
                {renderInput('productivityLevel', 'Productivity Level (e.g., High in mornings, procrastinator)')}
                {renderInput('studyHabits', 'Describe your study habits')}
              </div>
              <button className="btn-primary" onClick={nextStep} style={{ width: '100%', justifyContent: 'center' }}>Continue <ChevronRight size={18} /></button>
            </motion.div>
          )}

          {step === 4 && fd.role === 'student' && (
            <motion.div key="s4-student" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="hero-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Mental Health & Stressors</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {renderInput('biggestRoadblock', 'Biggest Academic Roadblock')}
                {renderInput('stressors', 'Current Stressors (e.g., Upcoming Exams)')}
                {renderInput('emotionalState', 'Current Emotional State (e.g., Anxious, Motivated)')}
                <div style={{ textAlign: 'left', color: '#fff' }}>
                  <label>Sleep Quality (1-10): {fd.sleepQuality}</label>
                  <input type="range" min="1" max="10" value={fd.sleepQuality} onChange={e => updateFd('sleepQuality', e.target.value)} style={{ width: '100%', marginTop: '0.5rem' }} />
                </div>
              </div>
              <button className="btn-primary" onClick={nextStep} style={{ width: '100%', justifyContent: 'center' }}>Continue <ChevronRight size={18} /></button>
            </motion.div>
          )}

          {/* Professional Steps */}

          {step === 2 && fd.role === 'professional' && (
            <motion.div key="s2-prof" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="hero-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Professional Profile</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {renderInput('profession', 'Profession (e.g., Software Engineering)')}
                {renderInput('industry', 'Industry (e.g., Tech, Healthcare)')}
                {renderInput('currentRole', 'Current Role (e.g., Senior Fullstack Developer)')}
              </div>
              <button className="btn-primary" onClick={nextStep} style={{ width: '100%', justifyContent: 'center' }}>Continue <ChevronRight size={18} /></button>
            </motion.div>
          )}

          {step === 3 && fd.role === 'professional' && (
            <motion.div key="s3-prof" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="hero-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Career & Work Style</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {renderInput('experienceLevel', 'Experience Level (e.g., 5 Years)')}
                <select className="glass-input" style={inputStyle} value={fd.workType} onChange={e => updateFd('workType', e.target.value)}>
                  <option value="" disabled style={{color: '#000'}}>Work Type...</option>
                  <option value="Remote" style={{color: '#000'}}>Remote</option>
                  <option value="Hybrid" style={{color: '#000'}}>Hybrid</option>
                  <option value="Office" style={{color: '#000'}}>Office</option>
                </select>
                {renderInput('careerGoals', 'Primary Career Goals')}
                {renderInput('workingHabits', 'Working Habits (e.g., Deep work mornings)')}
              </div>
              <button className="btn-primary" onClick={nextStep} style={{ width: '100%', justifyContent: 'center' }}>Continue <ChevronRight size={18} /></button>
            </motion.div>
          )}

          {step === 4 && fd.role === 'professional' && (
            <motion.div key="s4-prof" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="hero-title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Balance & Well-being</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
                {renderInput('biggestStressor', 'Biggest Workplace Stressor')}
                {renderInput('workLifeBalance', 'Describe your Work/Life Balance')}
                <div style={{ textAlign: 'left', color: '#fff' }}>
                  <label>Burnout Level (1-10): {fd.burnoutLevel}</label>
                  <input type="range" min="1" max="10" value={fd.burnoutLevel} onChange={e => updateFd('burnoutLevel', e.target.value)} style={{ width: '100%', marginTop: '0.5rem' }} />
                </div>
                <div style={{ textAlign: 'left', color: '#fff' }}>
                  <label>Sleep Quality (1-10): {fd.sleepQuality}</label>
                  <input type="range" min="1" max="10" value={fd.sleepQuality} onChange={e => updateFd('sleepQuality', e.target.value)} style={{ width: '100%', marginTop: '0.5rem' }} />
                </div>
              </div>
              <button className="btn-primary" onClick={nextStep} style={{ width: '100%', justifyContent: 'center' }}>Continue <ChevronRight size={18} /></button>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div key="s5" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
              <h2 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Initialize Profile.</h2>
              <p className="hero-subtitle" style={{ marginBottom: '2rem' }}>You're ready to meet your Future Self.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1rem' }}>
                {renderInput('name', 'Your Name')}
                {renderInput('email', 'Email Address', 'email')}
                {renderInput('password', 'Password', 'password')}
              </div>
              {error && <div style={{ color: '#ff6b6b', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}
              <button className="btn-primary" onClick={handleRegister} disabled={loading} style={{ width: '100%', justifyContent: 'center', marginTop: '1rem' }}>
                <span>{loading ? 'Initializing...' : 'Initialize AI'}</span>
                {!loading && <span className="btn-arrow">🚀</span>}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const inputStyle = { width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: '#fff', fontSize: '1rem', outline: 'none' };
