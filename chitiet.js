/* --- XỬ LÝ FORM LIÊN HỆ --- */
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.querySelector('#contact-form');

    if (contactForm) {
        contactForm.onsubmit = (e) => {
            e.preventDefault(); // Ngăn trang web tải lại

            // Lấy dữ liệu người dùng nhập (để sau này bạn có thể gửi lên server)
            const userName = document.querySelector('#name').value;

            // 1. Hiển thị thông báo thành công
            alert(`Cảm ơn ${userName}! Café LONG THÀNH đã nhận được lời nhắn của bạn.`);

            // 2. Xóa trắng form
            contactForm.reset();

            // 3. Tự động chuyển hướng về trang chủ sau 1 giây
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        };
    }
});