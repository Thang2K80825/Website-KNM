// Dữ liệu tạm cho các thành viên (sẽ cập nhật khung thông tin đầy đủ sau)
const teamData = {
    'An': { fullName: 'Trần Lê An', role: 'Phụ trách kịch bản chính', detail: 'Đã hoàn thành mạch truyện chính, tình tiết phim, edit, sáng tác nhạc và quay video.' },
    'Thắng': { fullName: 'Nguyễn Thành Thắng', role: 'Thiết kế Poster', detail: 'Chịu trách nhiệm tìm hình ảnh chủ đạo và draft poster.' },
    'Khánh': { fullName: 'Cao Ngọc Mỹ Khánh', role: 'Thư kí', detail: 'Làm dây đeo, kế hoạch nhóm, đóng phim nhân vật chính.' },
    'Mẫn': { fullName: 'Huỳnh Duy Mẫn', role: 'Thiết kế Logo & Dây đeo', detail: 'Sử dụng Photoshop/Canva để hoàn thiện bộ nhận diện.' },
    'Hiếu': { fullName: 'Lê Nguyễn Trọng Hiếu', role: 'Thiết kế Website', detail: 'Xây dựng cấu trúc, bố cục HTML/CSS cho trang web.' },
    'Trí': { fullName: 'Huỳnh Trọng Trí', role: 'Biên bản & Nội quy', detail: 'Chịu trách nhiệm lập hợp đồng nhóm và thư ký biên bản.' }
};

// Logic mở Modal thông tin thành viên
function openModal(name) {
    const modal = document.getElementById('teamModal');
    const memberName = document.getElementById('memberName');
    const memberInfo = document.getElementById('memberInfo');

    if(teamData[name]) {
        memberName.innerText = teamData[name].fullName;
        memberInfo.innerHTML = `<strong>Vai trò:</strong> ${teamData[name].role}<br><br><strong>Chi tiết:</strong> ${teamData[name].detail}`;
    } else {
        memberName.innerText = name;
        memberInfo.innerText = "Thông tin sẽ được cập nhật sau...";
    }
    
    modal.style.display = 'flex';
}

function closeModal() {
    document.getElementById('teamModal').style.display = 'none';
}

// Đóng modal khi click ra ngoài
window.onclick = function(event) {
    const modal = document.getElementById('teamModal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Logic cho Accordion trang Quy Tắc (Biên bản)
document.addEventListener("DOMContentLoaded", function() {
    var acc = document.getElementsByClassName("accordion");
    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener("click", function() {
            this.classList.toggle("active");
            var panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                panel.style.maxHeight = null;
            } else {
                panel.style.maxHeight = panel.scrollHeight + "px";
            } 
        });
    }
});
// -----------------------------------------
// LOGIC CHO TRANG THIẾT KẾ (PHÓNG TO ẢNH)
// -----------------------------------------

// Hàm mở ảnh phóng to
function openImageModal(imgSrc) {
    const modal = document.getElementById("imageModal");
    const expandedImg = document.getElementById("expandedImg");
    
    // Gán đường dẫn của ảnh vừa click vào khung ảnh phóng to
    expandedImg.src = imgSrc;
    
    // Hiển thị modal lên
    modal.style.display = "block";
}

// Hàm đóng ảnh
function closeImageModal() {
    document.getElementById("imageModal").style.display = "none";
}
