document.addEventListener("DOMContentLoaded", () => {
    // Select all elements with the class 'category-card'
    const cards = document.querySelectorAll(".category-card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            // Get the target category name from the HTML attribute
            const category = card.getAttribute("data-category");
            
            // Redirect to the corresponding HTML page
            // e.g., clicks on 'shoes' -> redirects to 'shoes.html'
            window.location.href = `${category}.html`;
        });
    });
});