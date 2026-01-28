const email = document.getElementById("email");
const password = document.getElementById("password");
const confirm = document.getElementById("confirm");
const phone = document.getElementById("phone");
const submit = document.getElementById("submit");

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^(0|\+84)[0-9]{9}$/;

function validateEmail() {
    if (!EMAIL_REGEX.test(email.value)) {
        emailMsg.textContent = "Email không hợp lệ";
        return false;
    }
    emailMsg.textContent = "";
    return true;
}

function validatePassword() {
    if (password.value.length < 6) {
        passMsg.textContent = "Ít nhất 6 ký tự";
        return false;
    }
    passMsg.textContent = "";
    return true;
}

function validateConfirm() {
    if (confirm.value !== password.value) {
        confirmMsg.textContent = "Password không khớp";
        return false;
    }
    confirmMsg.textContent = "";
    return true;
}

function validatePhone() {
    if (!PHONE_REGEX.test(phone.value)) {
        phoneMsg.textContent = "Số điện thoại không hợp lệ";
        return false;
    }
    phoneMsg.textContent = "";
    return true;
}

function checkForm() {
    submit.disabled = !(
        validateEmail() &&
        validatePassword() &&
        validateConfirm() &&
        validatePhone()
    );
}

[email, password, confirm, phone].forEach(i =>
    i.addEventListener("input", checkForm)
);
