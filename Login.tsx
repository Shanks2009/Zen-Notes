
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { 
  ArrowRight, Loader2, ShieldCheck, Calendar, User as UserIcon, Globe
} from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

// Extensive list of countries
const ALL_COUNTRIES = [
  { code: '+1', flag: '🇺🇸', name: 'USA/Canada' },
  { code: '+7', flag: '🇷🇺', name: 'Russia' },
  { code: '+20', flag: '🇪🇬', name: 'Egypt' },
  { code: '+27', flag: '🇿🇦', name: 'South Africa' },
  { code: '+30', flag: '🇬🇷', name: 'Greece' },
  { code: '+31', flag: '🇳🇱', name: 'Netherlands' },
  { code: '+33', flag: '🇫🇷', name: 'France' },
  { code: '+34', flag: '🇪🇸', name: 'Spain' },
  { code: '+39', flag: '🇮🇹', name: 'Italy' },
  { code: '+44', flag: '🇬🇧', name: 'UK' },
  { code: '+46', flag: '🇸🇪', name: 'Sweden' },
  { code: '+49', flag: '🇩🇪', name: 'Germany' },
  { code: '+52', flag: '🇲🇽', name: 'Mexico' },
  { code: '+54', flag: '🇦🇷', name: 'Argentina' },
  { code: '+55', flag: '🇧🇷', name: 'Brazil' },
  { code: '+60', flag: '🇲🇾', name: 'Malaysia' },
  { code: '+61', flag: '🇦🇺', name: 'Australia' },
  { code: '+62', flag: '🇮🇩', name: 'Indonesia' },
  { code: '+63', flag: '🇵🇭', name: 'Philippines' },
  { code: '+65', flag: '🇸🇬', name: 'Singapore' },
  { code: '+66', flag: '🇹🇭', name: 'Thailand' },
  { code: '+81', flag: '🇯🇵', name: 'Japan' },
  { code: '+82', flag: '🇰🇷', name: 'South Korea' },
  { code: '+84', flag: '🇻🇳', name: 'Vietnam' },
  { code: '+86', flag: '🇨🇳', name: 'China' },
  { code: '+90', flag: '🇹🇷', name: 'Turkey' },
  { code: '+91', flag: '🇮🇳', name: 'India' },
  { code: '+92', flag: '🇵🇰', name: 'Pakistan' },
  { code: '+94', flag: '🇱🇰', name: 'Sri Lanka' },
  { code: '+95', flag: '🇲🇲', name: 'Myanmar' },
  { code: '+98', flag: '🇮🇷', name: 'Iran' },
  { code: '+212', flag: '🇲🇦', name: 'Morocco' },
  { code: '+234', flag: '🇳🇬', name: 'Nigeria' },
  { code: '+966', flag: '🇸🇦', name: 'Saudi Arabia' },
  { code: '+971', flag: '🇦🇪', name: 'UAE' },
  { code: '+972', flag: '🇮🇱', name: 'Israel' },
];

const CLASSES = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12', 'College Year 1', 'College Year 2', 'College Year 3'];

type LoginStep = 'method' | 'otp' | 'details';
type AuthMode = 'login' | 'signup';
type LoginMethod = 'phone' | 'email';

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [step, setStep] = useState<LoginStep>('method');
  const [loginMethod, setLoginMethod] = useState<LoginMethod>('phone');
  
  // Form State
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');
  
  // OTP Logic
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [serverOtp, setServerOtp] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  
  // Registration Details
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [studentClass, setStudentClass] = useState(CLASSES[0]);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  // Smart Email Parsing
  const parseEmailName = (emailStr: string) => {
      // Only auto-fill if user hasn't typed anything yet or if it's a fresh parse
      if (!emailStr.includes('@')) return;
      
      const prefix = emailStr.split('@')[0];
      // Split by common separators: dot, underscore, hyphen
      const parts = prefix.split(/[._-]/);
      
      const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

      if (parts.length > 0 && !firstName) {
          setFirstName(capitalize(parts[0]));
      }
      if (parts.length > 1 && !lastName) {
          setLastName(capitalize(parts[1]));
      }
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'phone' && phoneNumber.length < 5) return alert("Please enter a valid mobile number.");
    if (loginMethod === 'email' && !email.includes('@')) return alert("Please enter a valid email.");
    
    setIsSending(true);

    // Email Flow: Skip OTP, Parse Name
    if (loginMethod === 'email') {
        if(authMode === 'signup') parseEmailName(email);
        setTimeout(() => {
            setIsSending(false);
            if (authMode === 'signup') {
                setStep('details');
            } else {
                handleFinalLogin();
            }
        }, 800);
        return;
    }

    // Phone Flow: Simulate OTP
    setTimeout(() => {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setServerOtp(code);
        setIsSending(false);
        setStep('otp');
        alert(`Your Verification Code is: ${code}`);
    }, 1500);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    if (enteredOtp === serverOtp) {
       if (authMode === 'signup') {
           setStep('details');
       } else {
           handleFinalLogin();
       }
    } else {
       alert('Invalid OTP');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) {
        document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !birthDate) return alert("Name and Birth Date are required");
    handleFinalLogin();
  };

  const handleFinalLogin = () => {
      const fName = firstName || "Student";
      const lName = lastName || "";
      
      const newUser: User = {
        id: Date.now().toString(),
        name: `${fName} ${lName}`,
        firstName: fName,
        lastName: lName,
        email: loginMethod === 'email' ? email : `${phoneNumber}@zennotes.user`,
        role: 'Student',
        avatar: `https://ui-avatars.com/api/?name=${fName}+${lName}&background=random`,
        studentClass,
        gender,
        birthDate: birthDate || '2000-01-01',
        joinedDate: new Date().toLocaleDateString()
      };
      onLogin(newUser);
  };

  const switchMode = (mode: AuthMode) => {
      setAuthMode(mode);
      setStep('method');
      setOtp(['', '', '', '', '', '']);
      setFirstName('');
      setBirthDate('');
  };

  return (
    <div className="flex min-h-screen bg-[#0f0f11] font-sans text-white overflow-hidden relative">
      <div className="w-full md:w-1/2 flex flex-col p-8 md:p-16 xl:p-24 justify-center relative z-10">
        <div className="absolute top-8 left-8 cursor-pointer z-20">
            <span className="text-2xl font-bold text-white tracking-tight">
                Zen<span className="text-[#a855f7]">Notes</span>
            </span>
        </div>

        {step === 'method' && (
            <div className="animate-in fade-in slide-in-from-left duration-500">
                <div className="mb-8">
                    <h1 className="text-5xl font-bold mb-2">{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
                    <p className="text-gray-400">
                        {authMode === 'login' ? 'Enter your credentials to access your dashboard.' : 'Join the community of top students today.'}
                    </p>
                </div>
                
                <div className="flex bg-[#1a1a1d] p-1 rounded-xl mb-6">
                    <button onClick={() => setLoginMethod('phone')} className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${loginMethod === 'phone' ? 'bg-[#a855f7] text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>Phone</button>
                    <button onClick={() => setLoginMethod('email')} className={`flex-1 py-3 rounded-lg text-sm font-bold transition-all ${loginMethod === 'email' ? 'bg-[#a855f7] text-white shadow-lg' : 'text-gray-400 hover:text-white'}`}>Email</button>
                </div>

                <form onSubmit={handleSendOtp} className="space-y-6">
                    {loginMethod === 'phone' ? (
                        <div className="flex bg-[#1a1a1d] border border-gray-800 rounded-xl overflow-hidden focus-within:border-[#a855f7] transition-colors">
                             <select 
                                value={countryCode}
                                onChange={(e) => setCountryCode(e.target.value)}
                                className="bg-[#1a1a1d] text-gray-300 px-3 py-4 text-base border-r border-gray-800 outline-none w-24 appearance-none"
                             >
                                {ALL_COUNTRIES.map(c => <option key={c.name} value={c.code}>{c.flag} {c.code}</option>)}
                             </select>
                             <input 
                                type="tel" 
                                value={phoneNumber} 
                                onChange={e => setPhoneNumber(e.target.value)} 
                                placeholder="Mobile Number" 
                                className="flex-1 bg-transparent px-4 py-4 outline-none text-white text-lg placeholder-gray-600" 
                             />
                        </div>
                    ) : (
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="name@example.com" className="w-full bg-[#1a1a1d] border border-gray-800 rounded-xl px-4 py-4 outline-none text-white text-lg focus:border-[#a855f7] transition-colors" />
                    )}
                    
                    <button type="submit" disabled={isSending} className="w-full bg-[#a855f7] hover:bg-[#9333ea] py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all flex items-center justify-center gap-2">
                        {isSending ? <Loader2 className="animate-spin" /> : (authMode === 'login' ? 'Login' : 'Continue')} <ArrowRight size={20} />
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-400">
                        {authMode === 'login' ? "Don't have an account? " : "Already have an account? "}
                        <button 
                            onClick={() => switchMode(authMode === 'login' ? 'signup' : 'login')} 
                            className="text-[#a855f7] font-bold hover:underline"
                        >
                            {authMode === 'login' ? 'Sign Up' : 'Log In'}
                        </button>
                    </p>
                </div>
            </div>
        )}

        {step === 'otp' && (
             <div className="animate-in fade-in slide-in-from-right duration-500">
                 <button onClick={() => setStep('method')} className="text-gray-500 hover:text-white mb-6 text-sm">← Back</button>
                 <h1 className="text-4xl font-bold mb-2">Verify OTP</h1>
                 <p className="text-gray-400 mb-8">Enter the code sent to your phone.</p>
                 
                 <form onSubmit={handleVerifyOtp} className="space-y-8">
                     <div className="flex gap-2 justify-between">
                         {otp.map((d, i) => <input key={i} id={`otp-${i}`} value={d} onChange={e => handleOtpChange(i, e.target.value)} maxLength={1} className="w-full h-16 bg-[#1a1a1d] text-center text-2xl font-bold rounded-xl border border-gray-800 focus:border-[#a855f7] outline-none transition-colors" />)}
                     </div>
                     <button type="submit" className="w-full bg-[#a855f7] hover:bg-[#9333ea] py-4 rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(168,85,247,0.3)]">Verify</button>
                 </form>
             </div>
        )}

        {step === 'details' && (
            <div className="animate-in fade-in slide-in-from-right duration-500">
                <h1 className="text-3xl font-bold mb-2">Setup Profile</h1>
                <p className="text-gray-400 mb-6">Tell us a bit about yourself.</p>
                
                <form onSubmit={handleFinalSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">First Name</label>
                            <input type="text" placeholder="John" value={firstName} onChange={e => setFirstName(e.target.value)} className="bg-[#1a1a1d] border border-gray-800 rounded-xl px-4 py-3 w-full outline-none focus:border-[#a855f7]" required />
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Last Name</label>
                            <input type="text" placeholder="Doe" value={lastName} onChange={e => setLastName(e.target.value)} className="bg-[#1a1a1d] border border-gray-800 rounded-xl px-4 py-3 w-full outline-none focus:border-[#a855f7]" />
                        </div>
                    </div>

                    <div>
                        <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Date of Birth</label>
                        <div className="relative">
                            <input type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} className="bg-[#1a1a1d] border border-gray-800 rounded-xl px-4 py-3 w-full outline-none focus:border-[#a855f7] text-white" required />
                            <Calendar className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" size={18} />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Class</label>
                            <select value={studentClass} onChange={e => setStudentClass(e.target.value)} className="bg-[#1a1a1d] border border-gray-800 rounded-xl px-4 py-3 w-full outline-none text-white focus:border-[#a855f7]">
                                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="text-xs text-gray-500 uppercase font-bold mb-1 block">Gender (Avatar)</label>
                             <div className="flex bg-[#1a1a1d] rounded-xl border border-gray-800 overflow-hidden">
                                 <button type="button" onClick={() => setGender('male')} className={`flex-1 py-3 text-sm font-bold ${gender === 'male' ? 'bg-[#a855f7] text-white' : 'text-gray-500'}`}>M</button>
                                 <button type="button" onClick={() => setGender('female')} className={`flex-1 py-3 text-sm font-bold ${gender === 'female' ? 'bg-[#a855f7] text-white' : 'text-gray-500'}`}>F</button>
                             </div>
                        </div>
                    </div>

                    <button type="submit" className="w-full bg-[#a855f7] hover:bg-[#9333ea] py-4 rounded-xl font-bold mt-4 shadow-[0_0_20px_rgba(168,85,247,0.3)] transition-all">Create Account</button>
                </form>
            </div>
        )}
      </div>
      
      {/* Decorative Right Side - Cleaned up */}
      <div className="hidden md:flex w-1/2 relative overflow-hidden bg-[#0b1121]">
        {/* Background Image */}
        <img 
            src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2670&auto=format&fit=crop" 
            alt="Abstract background" 
            className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        {/* Gradients overlays */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0f0f11] via-[#0f0f11]/60"></div>
        <div className="absolute inset-0 bg-[#a855f7]/10 mix-blend-overlay"></div>

        <div className="relative z-10 flex flex-col items-start justify-end p-16 h-full w-full">
            <div className="mb-12">
                <h2 className="text-5xl font-bold text-white mb-6 leading-tight drop-shadow-xl">
                    Your Digital <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#a855f7] to-blue-400">Study Sanctuary</span>
                </h2>
                <p className="text-gray-200 text-lg max-w-md leading-relaxed drop-shadow-md">
                    Organize resources, track your streaks, and master your subjects with ZenNotes. The ultimate dashboard for modern students.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};
