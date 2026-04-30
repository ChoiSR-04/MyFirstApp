import Link from 'next/link';

export default function Home() {
  return (
    <main className="main-container">
      <div className="form-wrapper" style={{ maxWidth: '600px' }}>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <h1 style={{ 
            fontSize: '56px', 
            fontWeight: '800', 
            marginBottom: '20px',
            background: 'linear-gradient(135deg, #ffffff 0%, #00d2ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>My Premium App</h1>
          
          <p style={{ 
            fontSize: '20px', 
            color: 'rgba(255, 255, 255, 0.6)', 
            marginBottom: '40px',
            lineHeight: '1.6'
          }}>
            Next.js와 Prisma로 재구성된 프리미엄 인증 시스템입니다.<br />
            PostgreSQL을 활용하여 더욱 안전하고 강력해졌습니다.
          </p>

          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <Link href="/login" style={{ flex: 1 }}>
              <button>로그인</button>
            </Link>
            <Link href="/signup" style={{ flex: 1 }}>
              <button style={{ 
                background: 'rgba(255, 255, 255, 0.05)', 
                border: '1px solid rgba(255, 255, 255, 0.2)' 
              }}>회원가입</button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
