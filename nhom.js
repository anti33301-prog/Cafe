document.addEventListener('DOMContentLoaded', () => {
    const birdsContainer = document.getElementById('birds-box');

    // Hàm tạo chim bay
    function createBird() {
        const bird = document.createElement('i');
        bird.className = 'fas fa-dove bird';
        
        // Vị trí ngẫu nhiên theo chiều dọc
        const randomTop = Math.random() * 200 + 50; 
        bird.style.top = `${randomTop}px`;
        
        // Tốc độ bay ngẫu nhiên
        const duration = Math.random() * 10 + 10;
        bird.style.animationDuration = `${duration}s`;

        birdsContainer.appendChild(bird);

        // Xóa chim sau khi bay xong để tránh nặng trang
        setTimeout(() => {
            bird.remove();
        }, duration * 1000);
    }

    // Cứ 3 giây tạo 1 con chim mới
    setInterval(createBird, 3000);

    // Hiệu ứng đặc biệt cho Nhóm trưởng Hùng
    const leaderCard = document.querySelector('.member-card.leader');
    leaderCard.onclick = () => {
        leaderCard.style.transform = "scale(1.1) translateY(-10px)";
        setTimeout(() => {
            leaderCard.style.transform = "scale(1) translateY(0)";
        }, 300);
    };

    // Toggle thông tin thành viên trên thiết bị cảm ứng / màn hình nhỏ
    const memberCards = document.querySelectorAll('.member-card');
    memberCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Nếu nhấn vào link/button/summary thì không toggle
            if (e.target.closest('a') || e.target.closest('button') || e.target.closest('summary')) return;

            const isTouch = ('ontouchstart' in window) || window.innerWidth <= 900;
            if (!isTouch) return; // trên desktop dùng hover, không toggle

            const isNowOpen = card.classList.toggle('show');
            if (isNowOpen) {
                // đóng các card khác
                memberCards.forEach(other => { if (other !== card) other.classList.remove('show'); });
            }
        });
    });
});