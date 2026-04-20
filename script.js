const form = document.getElementById('order-form');
const successMessage = document.getElementById('success-message');

const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const productSelect = document.getElementById('product');
const quantityInput = document.getElementById('quantity');
const messageInput = document.getElementById('message');
const messageCount = document.getElementById('message-count');
const submitBtn = document.getElementById('submit-btn');

const menuToggle = document.getElementById('menu-toggle');
const navlinks = document.getElementById('navlinks');
const navItems = document.querySelectorAll('#navlinks a');

const nameError = document.getElementById('name-error');
const phoneError = document.getElementById('phone-error');
const productError = document.getElementById('product-error');
const quantityError = document.getElementById('quantity-error');

function updateSubmitState() {
    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isProductValid = validateProduct();
    const isQuantityValid = validateQuantity();

    submitBtn.disabled = !(isNameValid && isPhoneValid && isProductValid && isQuantityValid);
}

messageInput.addEventListener('input', function() {
    const count = messageInput.value.length;
    messageCount.textContent = `${count} character${count !== 1 ? 's' : ''}`;

    if (count > 200) {
        messageCount.classList.add('warning');
    } else {
        messageCount.classList.remove('warning');
    }
});



function showError(element, message, input) {
    element.textContent = message;
    element.style.display = 'block';
    input.classList.add('input-error');
    input.classList.remove('input-valid');
}

function hideError(element, input) {
    element.textContent = '';
    element.style.display = 'none';
    input.classList.remove('input-error');
    input.classList.add('input-valid');
}

function validateName() {
    const name = nameInput.value.trim();

    if (name.length < 3) {
        showError(nameError, 'Please enter a valid name (at least 3 characters).', nameInput);
        return false;
    }

    hideError(nameError, nameInput);
    return true;
}

function validatePhone() {
    const phone = phoneInput.value.replace(/\s+/g, '');
    const phonePattern = /^(237)?[0-9]{9}$/;

    if (!phonePattern.test(phone)) {
        showError(phoneError, 'Please enter a valid Cameroon phone number.',phoneInput);
        return false;
    }

    hideError(phoneError, phoneInput);
    return true;
}

function validateProduct() {
    if (productSelect.value === '') {
        showError(productError, 'Please select a product.', productSelect);
        return false;
    }

    hideError(productError, productSelect);
    return true;
}

function validateQuantity() {
    const quantity = quantityInput.value;

    if (!quantity || Number(quantity) <= 0) {
        showError(quantityError, 'Please enter a valid quantity (positive number).', quantityInput);
        return false;
    }

    hideError(quantityError, quantityInput);
    return true;
}

nameInput.addEventListener('input', updateSubmitState);
phoneInput.addEventListener('input', updateSubmitState);
productSelect.addEventListener('change', updateSubmitState);
quantityInput.addEventListener('input', updateSubmitState);

updateSubmitState();

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isPhoneValid = validatePhone();
    const isProductValid = validateProduct();
    const isQuantityValid = validateQuantity();

if (!isNameValid || !isPhoneValid || !isProductValid || !isQuantityValid) {
    successMessage.style.display = 'none';

    if (!isNameValid) {
        nameInput.focus();
    } else if (!isPhoneValid) {
        phoneInput.focus();
    } else if (!isProductValid) {
        productSelect.focus();
    } else if (!isQuantityValid) {
        quantityInput.focus();
    }

    return;
}

const productName = productSelect.value;
const cleanedPhone = phoneInput.value.replace(/\s+/g, '');
const whatsappNumber = "237680790646";

const whatsappText = `Hello, I would like to place an order.

Name: ${nameInput.value.trim()}
Phone: ${cleanedPhone}
Product: ${productName}
Quantity: ${quantityInput.value} kg
Order Details: ${messageInput.value.trim()}`;

    const encodedMessage = encodeURIComponent(whatsappText);

    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');

    successMessage.style.display = 'block';
    form.reset();

    updateSubmitState();

    nameInput.classList.remove('input-valid');
    phoneInput.classList.remove('input-valid');
    productSelect.classList.remove('input-valid');
    quantityInput.classList.remove('input-valid');

    hideError(nameError, nameInput);
    hideError(phoneError, phoneInput);
    hideError(productError, productSelect);
    hideError(quantityError, quantityInput);

    messageCount.textContent = '0 characters';
    messageCount.classList.remove('warning');

    setTimeout(function() {
        successMessage.style.display = 'none';
    }, 3000);
});

   menuToggle.addEventListener('click', function() {
        navlinks.classList.toggle('show');

        if (navlinks.classList.contains('show')) {
            menuToggle.textContent = '✖';
        } else {
            menuToggle.textContent = '☰';
        }

    });

    navItems.forEach(function(link) {
        link.addEventListener('click', function() {
            navlinks.classList.remove('show');
            menuToggle.textContent = '☰';
        });
    });
