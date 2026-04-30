'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        alert('로그인에 성공했습니다!');
        // 사용자 정보를 로컬 스토리지에 저장 (임시 유지용)
        localStorage.setItem('user', JSON.stringify(data.user));
        router.push('/dashboard');
      } else {
        alert(data.error || '로그인에 실패했습니다.');
      }
    } catch (error) {
      console.error(error);
      alert('서버와 통신 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="main-container">
      <div className="form-wrapper">
        <div className="glass-card">
          <form onSubmit={handleSubmit}>
            <h3>로그인</h3>

            <div className="input-group">
              <label htmlFor="email">이메일</label>
              <input 
                type="email" 
                id="email" 
                placeholder="hello@example.com" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required 
              />
            </div>

            <div className="input-group">
              <label htmlFor="password">비밀번호</label>
              <input 
                type="password" 
                id="password" 
                placeholder="비밀번호를 입력하세요" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                required 
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? '로그인 중...' : '로그인'}
            </button>

            <div className="link-text">
              계정이 없으신가요? <Link href="/signup">회원가입</Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
