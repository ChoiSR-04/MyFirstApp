document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');

    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            // 기본 폼 제출 동작(새로고침 및 페이지 이동 등)을 막습니다.
            e.preventDefault();

            // 입력된 데이터 가져오기
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const passwordConfirm = document.getElementById('password-confirm').value;

            // 간단한 유효성 검사 (비밀번호 일치 확인)
            if (password !== passwordConfirm) {
                alert('비밀번호가 일치하지 않습니다.');
                return;
            }

            // 저장할 사용자 데이터 객체 생성
            const userData = {
                name: name,
                email: email,
                password: password // 실제 서비스에서는 비밀번호를 평문으로 저장하면 안 됩니다!
            };

            // 기존에 저장된 사용자 목록이 있는지 확인하고 배열로 가져오기
            // 데이터가 없다면 빈 배열을 기본값으로 사용
            let users = JSON.parse(localStorage.getItem('users')) || [];

            // 이메일 중복 검사
            const isEmailExist = users.some(user => user.email === email);
            if (isEmailExist) {
                alert('이미 가입된 이메일입니다.');
                return;
            }

            // 새로운 사용자 데이터를 배열에 추가
            users.push(userData);

            // 업데이트된 사용자 목록을 다시 LocalStorage에 JSON 문자열 형태로 저장
            localStorage.setItem('users', JSON.stringify(users));

            alert('회원가입이 완료되었습니다!');
            
            // 회원가입 성공 후 로그인 페이지로 이동
            window.location.href = 'login.html';
        });
    }
});
