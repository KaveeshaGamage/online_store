<?php
session_start(); // Start the session to access cart

// Check if product ID is set
if (isset($_POST['product_id'])) {
    $product_id = $_POST['product_id'];

    // Fetch product details from the database
    include('db.php');
    $query = "SELECT * FROM products WHERE id = $product_id";
    $result = $conn->query($query);
    $product = $result->fetch_assoc();

    // If the product exists, add it to the cart
    if ($product) {
        // Initialize the cart session if not set
        if (!isset($_SESSION['cart'])) {
            $_SESSION['cart'] = array();
        }

        // Add product to the cart session
        $_SESSION['cart'][] = $product;
    }
}

// Redirect to the user dashboard or view cart page
header("Location: user_dashboard.php");
exit();
?>
