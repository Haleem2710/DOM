document.addEventListener("DOMContentLoaded", function () {
    // Select all necessary elements
    const plusButtons = document.querySelectorAll(".plus-btn");
    const minusButtons = document.querySelectorAll(".minus-btn");
    const deleteButtons = document.querySelectorAll(".delete-btn");
    const likeButtons = document.querySelectorAll(".like-btn");
    const totalPriceElement = document.querySelector(".total-price");

    // Function to recalculate the total price
    function updateTotal() {
        let total = 0;
        document.querySelectorAll(".cart-item").forEach(item => {
            const price = parseFloat(item.querySelector(".price").textContent.replace("$", ""));
            const quantity = parseInt(item.querySelector(".quantity").textContent);
            total += price * quantity;
        });
        totalPriceElement.textContent = `$${total.toFixed(2)}`;
    }

    // Handle plus button
    plusButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            const quantityElem = this.parentElement.querySelector(".quantity");
            let quantity = parseInt(quantityElem.textContent);
            quantityElem.textContent = quantity + 1;
            updateTotal();
        });
    });

    // Handle minus button
    minusButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            const quantityElem = this.parentElement.querySelector(".quantity");
            let quantity = parseInt(quantityElem.textContent);
            if (quantity > 1) { // prevent going below 1
                quantityElem.textContent = quantity - 1;
                updateTotal();
            }
        });
    });

    // Handle delete button
    deleteButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            this.closest(".cart-item").remove();
            updateTotal();
        });
    });

    // Handle like button
    likeButtons.forEach(btn => {
        btn.addEventListener("click", function () {
            this.classList.toggle("liked"); // 'liked' will be styled in CSS
        });
    });

    // Calculate initial total
    updateTotal();
});