'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('비밀번호가 일치하지 않습니다.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert('회원가입이 완료되었습니다!');
        router.push('/login');
      } else {
        alert(data.error || '회원가입에 실패했습니다.');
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
            <h3>회원가입</h3>
            
            <div className="input-group">
              <label htmlFor="name">이름</label>
              <input 
                type="text" 
                id="name" 
                placeholder="홍길동" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required 
              />
            </div>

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

            <div className="input-group">
              <label htmlFor="confirmPassword">비밀번호 확인</label>
              <input 
                type="password" 
                id="confirmPassword" 
                placeholder="비밀번호를 다시 입력하세요" 
                value={formData.confirmPassword}
                onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                required 
              />
            </div>

            <button type="submit" disabled={loading}>
              {loading ? '가입 중...' : '가입하기'}
            </button>
            
            <div className="link-text">
              이미 계정이 있으신가요? <Link href="/login">로그인</Link>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
