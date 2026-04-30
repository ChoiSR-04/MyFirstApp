'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import confetti from 'canvas-confetti';

export default function DashboardPage() {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (!savedUser) {
      router.push('/login');
      return;
    }
    const parsedUser = JSON.parse(savedUser);
    setUser(parsedUser);

    // Trigger confetti
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    router.push('/');
  };

  if (!user) return null;

  return (
    <main className="main-container">
      <div className="form-wrapper" style={{ maxWidth: '500px' }}>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <div style={{ 
            fontSize: '48px', 
            marginBottom: '20px',
            animation: 'bounce 2s infinite ease-in-out'
          }}>🎉</div>
          
          <h3 style={{ 
            fontSize: '36px', 
            background: 'linear-gradient(to right, #ffffff, #a5f3fc)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>Login Success!</h3>
          
          <p style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '18px', marginBottom: '40px' }}>
            <span style={{ color: '#00d2ff', fontWeight: 'bold' }}>{user.name}</span>님, 돌아오신 것을 환영합니다!<br />
            성공적으로 대시보드에 접속하셨습니다.
          </p>

          <div className="stats-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '15px', 
            marginBottom: '40px' 
          }}>
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.03)', 
              padding: '20px', 
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#00d2ff' }}>Active</span>
              <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase' }}>Status</span>
            </div>
            <div style={{ 
              background: 'rgba(255, 255, 255, 0.03)', 
              padding: '20px', 
              borderRadius: '16px',
              border: '1px solid rgba(255, 255, 255, 0.08)'
            }}>
              <span style={{ display: 'block', fontSize: '20px', fontWeight: 'bold', color: '#00d2ff' }}>
                {new Date().toLocaleDateString('ko-KR', { month: '2-digit', day: '2-digit' })}
              </span>
              <span style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase' }}>Last Login</span>
            </div>
          </div>

          <button onClick={() => router.push('/')}>서비스 시작하기</button>
          <button 
            onClick={handleLogout}
            style={{ 
              background: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid rgba(255, 255, 255, 0.1)',
              marginTop: '15px'
            }}
          >로그아웃</button>
        </div>
      </div>

      <style jsx>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </main>
  );
}
