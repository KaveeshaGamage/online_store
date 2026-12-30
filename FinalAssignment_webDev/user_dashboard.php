<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>User Dashboard</title>
    <link rel="stylesheet" href="user_dashboard.css">
    <!-- Bootstrap for styling -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>

    <!-- Navigation Bar -->
    <?php include('navbar.php'); ?>

    <!-- Content for the User Dashboard -->
    <div class="container">
        <h1>User Dashboard</h1>
        <p>Welcome, User!</p>

        <h2>Available Products for Purchase:</h2>

        <?php
        // Fetch products from the database
        include('db.php');
        $query = "SELECT * FROM products";
        $result = $conn->query($query);

        if ($result->num_rows > 0) {
            echo '<div class="row">';
            while ($row = $result->fetch_assoc()) {
        ?>
                <div class="col-md-4">
                    <div class="product card mb-3">
                        <div class="card-body">
                            <h3 class="card-title"><?php echo htmlspecialchars($row['name']); ?></h3>
                            <p class="card-text"><?php echo htmlspecialchars($row['description']); ?></p>
                            <p><strong>Price:</strong> $<?php echo htmlspecialchars($row['price']); ?></p>

                            <!-- Display product image -->
                            <?php if (!empty($row['image']) && file_exists($row['image'])) { ?>
                                <img src="<?php echo htmlspecialchars($row['image']); ?>" width="150" height="150" alt="Product Image" class="img-fluid">
                            <?php } else { ?>
                                <p>No Image Available</p>
                            <?php } ?>

                            <!-- Add to Cart Button -->
                            <form action="add_to_cart.php" method="POST">
                                <input type="hidden" name="product_id" value="<?php echo $row['id']; ?>">
                                <button type="submit" class="btn btn-primary mt-2">Add to Cart</button>
                            </form>
                        </div>
                    </div>
                </div>
        <?php
            }
            echo '</div>';
        } else {
            echo "<p>No products available at the moment.</p>";
        }
        ?>
    </div>

    <!-- Bootstrap JS for responsive features -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
