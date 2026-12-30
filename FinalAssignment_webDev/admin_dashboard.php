<?php
session_start();
if (!isset($_SESSION['role']) || $_SESSION['role'] != 'admin') {
    header("Location: login.php"); // Redirect to login if the user is not an admin
    exit();
}

include('db.php'); // Include database connection
include('admin_navbar.php'); // Include admin navbar
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard</title>
    <link rel="stylesheet" href="admiin_dashboard.css"> <!-- Corrected CSS file -->
</head>
<body>

<div class="container">
    <h1>Admin Dashboard</h1>
    <p>Welcome, Admin!</p>

    <!-- Manage Products Section -->
    <h2>Manage Products</h2>
    <?php
    $product_query = "SELECT * FROM products";
    $product_result = $conn->query($product_query);

    if ($product_result->num_rows > 0) {
        echo "<table border='1'>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Barcode</th>
                    <th>Admin Update</th>
                    <th>Image</th>
                </tr>";
        
        while ($row = $product_result->fetch_assoc()) {
            // Check if the product has an image and display it if it exists
            if (!empty($row['image']) && file_exists($row['image'])) {
                $imagePath = $row['image'];
                $imageHtml = "<img src='{$imagePath}' alt='Product Image' width='80' height='80'>";
            } else {
                $imageHtml = "<p>No Image</p>"; // Show "No Image" if there's no image
            }

            echo "<tr>
                    <td>{$row['id']}</td>
                    <td>{$row['name']}</td>
                    <td>{$row['product_brand']}</td>
                    <td>{$row['description']}</td>
                    <td>\${$row['price']}</td>
                    <td>{$row['barcode']}</td>
                    <td>" . ($row['admin_update'] ? 'Yes' : 'No') . "</td>
                    <td>{$imageHtml}</td>
                  </tr>";
        }
        echo "</table>";
    } else {
        echo "<p>No products available.</p>";
    }
    ?>
<!-- Manage Users Section -->
<h2>Manage Users</h2>
    <?php
    $user_query = "SELECT * FROM users";
    $user_result = $conn->query($user_query);

    if ($user_result->num_rows > 0) {
        echo "<table border='1'>
                <tr>
                    <th>ID</th>
                    <th>Email</th>
                    <th>Role</th>
                </tr>";
        
        while ($row = $user_result->fetch_assoc()) {
            echo "<tr>
                    <td>{$row['id']}</td>
                    <td>{$row['email']}</td>
                    <td>{$row['role']}</td>
                  </tr>";
        }
        echo "</table>";
    } else {
        echo "<p>No users available.</p>";
    }
    ?>
</div>

</body>
</html>
