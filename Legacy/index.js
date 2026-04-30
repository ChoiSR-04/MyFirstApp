document.addEventListener('DOMContentLoaded', () => {
    // 버튼 요소 가져오기
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');

    // 로그인 버튼 클릭 이벤트
    if (loginBtn) {
        loginBtn.addEventListener('click', () => {
            window.location.href = 'login.html';
        });
    }

    // 회원가입 버튼 클릭 이벤트
    if (signupBtn) {
        signupBtn.addEventListener('click', () => {
            window.location.href = 'signup.html';
        });
    }
});
