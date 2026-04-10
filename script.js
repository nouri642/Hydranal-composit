let currentNum = "";

function openModal(num, title) {
    currentNum = num;
    document.getElementById('modal-title').innerText = title;
    document.getElementById('modal-num').innerText = num;
    document.getElementById('modal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

document.getElementById('confirm-call').onclick = function() {
    window.location.href = "tel:" + currentNum;
    closeModal();
};

// إغلاق النافذة عند الضغط خارجها
window.onclick = function(event) {
    if (event.target == document.getElementById('modal')) {
        closeModal();
    }
};
