<?php
session_start(); // Start the session to access cart
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Your Cart</title>
    <link rel="stylesheet" href="cart.css">
</head>
<body>

    <!-- Navigation Bar -->
    <?php include('navbar.php'); ?>

    <div class="container">
        <h1>Your Shopping Cart</h1>

        <?php if (isset($_SESSION['cart']) && count($_SESSION['cart']) > 0): ?>
            <ul class="list-group">
                <?php foreach ($_SESSION['cart'] as $item): ?>
                    <li class="list-group-item d-flex justify-content-between align-items-center">
                        <div class="d-flex">
                            <!-- Product Image with Extra Space -->
                            <img src="<?php echo htmlspecialchars($item['image']); ?>" width="120" alt="Product Image" class="mr-4">
                            
                            <!-- Product Description and Price -->
                            <div>
                                <h5><?php echo htmlspecialchars($item['name']); ?></h5>
                                <p><?php echo htmlspecialchars($item['description']); ?></p>
                                <p><strong>Price:</strong> $<?php echo htmlspecialchars($item['price']); ?></p>
                            </div>
                        </div>

                        <!-- Buttons -->
                        <div>
                            <button class="btn btn-danger mt-2" onclick="window.location.href='remove_cart.php'">Remove from Cart</button>
                            <button class="btn btn-secondary mt-2" onclick="window.location.href='payment.php'">Payment</button>
                        </div>
                    </li>
                <?php endforeach; ?>
            </ul>

            <!-- Proceed to Checkout Button -->
            <a href="checkout.php" class="btn btn-primary mt-3">Proceed to Checkout</a>
        <?php else: ?>
            <p>Your cart is empty.</p>
        <?php endif; ?>

        <a href="user_dashboard.php" class="btn btn-secondary mt-3">Back to Dashboard</a>
    </div>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
