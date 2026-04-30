document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            // 폼 제출 방지 (새로고침 방지)
            e.preventDefault();

            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // LocalStorage에서 가입된 사용자 목록 가져오기
            const users = JSON.parse(localStorage.getItem('users')) || [];

            // 이메일과 비밀번호가 일치하는 사용자 찾기
            const matchedUser = users.find(user => user.email === email && user.password === password);

            if (matchedUser) {
                // 로그인 성공!
                alert('로그인에 성공했습니다! 환영합니다.');
                
                // 대시보드 등에서 이름을 표시하기 위해 현재 사용자 이름을 잠시 저장
                localStorage.setItem('currentUserName', matchedUser.name);
                
                // 대시보드 페이지로 이동
                window.location.href = 'dashboard.html';
            } else {
                // 로그인 실패
                alert('이메일 또는 비밀번호가 일치하지 않습니다.');
            }
        });
    }
});
