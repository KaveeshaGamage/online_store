<?php
session_start(); // Start the session to access cart

// Check if there are items in the cart
if (!isset($_SESSION['cart']) || count($_SESSION['cart']) == 0) {
    header("Location: user_dashboard.php"); // Redirect to the dashboard if the cart is empty
    exit();
}

// Process the checkout form submission
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Process the form data (shipping address, payment info, etc.)
    $shipping_name = $_POST['shipping_name'];
    $shipping_address = $_POST['shipping_address'];
    $shipping_city = $_POST['shipping_city'];
    $shipping_zip = $_POST['shipping_zip'];
    $payment_method = $_POST['payment_method'];

    // For now, we'll just store the order in the session and display a thank-you message.
    // In a real system, this data would be saved in a database, and payment would be processed.

    $_SESSION['order'] = [
        'shipping_name' => $shipping_name,
        'shipping_address' => $shipping_address,
        'shipping_city' => $shipping_city,
        'shipping_zip' => $shipping_zip,
        'payment_method' => $payment_method,
        'cart' => $_SESSION['cart']
    ];

    // Clear the cart after the order is placed
    unset($_SESSION['cart']);

    // Redirect to the order confirmation page
    header("Location: order_confirmation.php");
    exit();
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Checkout</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>

    <!-- Navigation Bar -->
    <?php include('navbar.php'); ?>

    <div class="container">
        <h1>Checkout</h1>

        <!-- Display Cart Items -->
        <h3>Your Cart:</h3>
        <ul class="list-group mb-4">
            <?php foreach ($_SESSION['cart'] as $item): ?>
                <li class="list-group-item">
                    <h5><?php echo htmlspecialchars($item['name']); ?></h5>
                    <p><?php echo htmlspecialchars($item['description']); ?></p>
                    <p><strong>Price:</strong> $<?php echo htmlspecialchars($item['price']); ?></p>
                    <img src="<?php echo htmlspecialchars($item['image']); ?>" width="100" alt="Product Image">
                </li>
            <?php endforeach; ?>
        </ul>

        <!-- Checkout Form -->
        <h3>Shipping Information:</h3>
        <form action="checkout.php" method="POST">
            <div class="mb-3">
                <label for="shipping_name" class="form-label">Full Name</label>
                <input type="text" class="form-control" id="shipping_name" name="shipping_name" required>
            </div>
            <div class="mb-3">
                <label for="shipping_address" class="form-label">Shipping Address</label>
                <input type="text" class="form-control" id="shipping_address" name="shipping_address" required>
            </div>
            <div class="mb-3">
                <label for="shipping_city" class="form-label">City</label>
                <input type="text" class="form-control" id="shipping_city" name="shipping_city" required>
            </div>
            <div class="mb-3">
                <label for="shipping_zip" class="form-label">Zip Code</label>
                <input type="text" class="form-control" id="shipping_zip" name="shipping_zip" required>
            </div>

            <h3>Payment Information:</h3>
            <div class="mb-3">
                <label for="payment_method" class="form-label">Payment Method</label>
                <select class="form-select" id="payment_method" name="payment_method" required>
                    <option value="credit_card">Credit Card</option>
                    <option value="paypal">PayPal</option>
                    <option value="bank_transfer">Bank Transfer</option>
                </select>
            </div>

            <button type="submit" class="btn btn-primary">Place Order</button>
        </form>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
