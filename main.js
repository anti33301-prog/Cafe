/* --- 1. BIẾN DÙNG CHUNG --- */
let searchForm = document.querySelector('.search-form');
let navbar = document.querySelector('.navbar');
let searchBox = document.querySelector('#search-box');
let loginContainer = document.querySelector('.login-form-container');
let regForm = document.querySelector('#register-form');
let logForm = document.querySelector('#login-form');

/* --- 2. XỬ LÝ HEADER (SEARCH & MENU) --- */
if(document.querySelector('#search-btn')){
    document.querySelector('#search-btn').onclick = () => {
        searchForm.classList.toggle('active');
        navbar.classList.remove('active');
        searchBox.focus();
    }
}

let menuBtn = document.querySelector('#menu-btn');
if(menuBtn){
    menuBtn.onclick = () => {
        navbar.classList.toggle('active');
        searchForm.classList.remove('active');
    }
}

window.onscroll = () => {
    if(searchForm) searchForm.classList.remove('active');
    if(navbar) navbar.classList.remove('active');
}

/* --- 3. CHỨC NĂNG TÌM KIẾM --- */
function performSearch() {
    let filter = searchBox.value.toLowerCase().trim();
    let menuBoxes = document.querySelectorAll('.menu .box, .products .box');
    let found = false;

    if (filter === "") {
        alert("Vui lòng nhập tên món cần tìm!");
        return;
    }

    menuBoxes.forEach(box => {
        let name = box.querySelector('h3').innerText.toLowerCase();
        if (name.includes(filter)) {
            box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            box.style.border = "2px solid #00ff33";
            box.style.transform = "scale(1.05)";
            setTimeout(() => {
                box.style.border = "var(--border)";
                box.style.transform = "scale(1)";
            }, 3000);
            found = true;
            searchForm.classList.remove('active');
        }
    });

    if (!found) alert("Không tìm thấy món: " + filter);
}

if(searchBox){
    searchBox.addEventListener('keypress', (e) => { if (e.key === 'Enter') performSearch(); });
    document.querySelector('.search-form label').onclick = () => performSearch();
}

/* --- 4. XỬ LÝ GIỎ HÀNG & THÔNG BÁO --- */
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    button.onclick = (e) => {
        e.stopPropagation(); // Ngăn chặn việc mở Modal khi chỉ muốn thêm vào giỏ
        let productName = button.getAttribute('data-name');
        showNotice(productName);
    }
});

function showNotice(name) {
    let oldNotice = document.querySelector('.cart-notice');
    if (oldNotice) oldNotice.remove();

    let notice = document.createElement('div');
    notice.className = 'cart-notice';
    notice.style.cssText = `background: #d3ad7f; color: #fff; padding: 1.5rem 3rem; text-align: center; font-size: 1.8rem; position: fixed; bottom: 2rem; right: 2rem; z-index: 15000; border-radius: .5rem; box-shadow: 0 .5rem 1rem rgba(0,0,0,0.3); animation: fadeIn 0.4s;`;
    notice.innerHTML = `<i class="fas fa-check"></i> Đã thêm: ${name}`;
    document.body.appendChild(notice);
    setTimeout(() => { if (notice) notice.remove(); }, 3000);
}

/* --- 5. ĐĂNG NHẬP / ĐĂNG KÝ --- */
if(document.querySelector('#login-btn')){
    document.querySelector('#login-btn').onclick = () => loginContainer.classList.add('active');
}
if(document.querySelector('#close-login-btn')){
    document.querySelector('#close-login-btn').onclick = () => loginContainer.classList.remove('active');
}

if(document.querySelector('#go-to-register')){
    document.querySelector('#go-to-register').onclick = (e) => {
        e.preventDefault();
        logForm.style.display = 'none';
        regForm.style.display = 'block';
    }
}
if(document.querySelector('#go-to-login')){
    document.querySelector('#go-to-login').onclick = (e) => {
        e.preventDefault();
        regForm.style.display = 'none';
        logForm.style.display = 'block';
    }
}

/* --- 6. XỬ LÝ MODAL CHI TIẾT SẢN PHẨM (QUAN TRỌNG) --- */
let productModal = document.querySelector('#product-modal');
let closeModal = document.querySelector('#close-modal');

document.querySelectorAll('.products .box, .menu .box').forEach(box => {
    box.onclick = (e) => {
        // Nếu bấm vào nút bấm hoặc icon bên trong thì không mở modal
        if(e.target.closest('.btn') || e.target.closest('.icons')) return;

        let name = box.querySelector('h3').innerText;
        let price = box.querySelector('.price').innerText.split('\n')[0];
        let imgSrc = box.querySelector('img').src;

        document.querySelector('#modal-title').innerText = name;
        document.querySelector('#modal-price').innerText = price;
        document.querySelector('#modal-img').src = imgSrc;
        
        productModal.classList.add('active');
        productModal.style.display = 'flex'; // Đảm bảo nó hiện ra
    }
});

if(closeModal){
    closeModal.onclick = () => {
        productModal.classList.remove('active');
        productModal.style.display = 'none';
    }
}

window.onclick = (e) => {
    if (e.target == productModal) {
        productModal.classList.remove('active');
        productModal.style.display = 'none';
    }
}
/* --- 7. XỬ LÝ NÚT MUA NGAY TRÊN MODAL --- */
let buyBtn = document.querySelector('#modal-buy-btn');

if(buyBtn) {
    buyBtn.onclick = () => {
        // 1. Hiện thông báo thành công
        alert("Chúc mừng! Bạn đã Mua Thành Công đơn hàng này.");
        
        // 2. Thoát (đóng) Modal
        if(productModal) {
            productModal.classList.remove('active');
            productModal.style.display = 'none';
        }

        // 3. (Tùy chọn) Có thể reset lại vị trí trang hoặc làm sạch dữ liệu nếu cần
        console.log("Giao dịch hoàn tất.");
    }
}