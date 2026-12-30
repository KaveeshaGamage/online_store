<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Product Management</title>
    <link rel="stylesheet" href="admiin_dashboard.css">
</head>
<body>

<?php
include('admin_navbar.php'); 
session_start();
if ($_SESSION['role'] != 'admin') {
    header("Location: login.php"); // Redirect to login if the user is not an admin
    exit();
}

include('db.php');

echo "<div class='container mt-4'>";
echo "<h1 class='text-center'>Admin Product Management</h1>";
echo "<p class='text-center'>Welcome Admin! Here you can manage products.</p>";

// Fetch all products from the database
$product_query = "SELECT * FROM products";
$product_result = $conn->query($product_query);

if ($product_result->num_rows > 0) {
    echo "<table class='table table-bordered table-striped mt-3'>
            <thead class='table-dark'>
                <tr>
                    <th>ID</th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Description</th>
                    <th>Price</th>
                    <th>Barcode</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>";
    
    while ($row = $product_result->fetch_assoc()) {
        echo "<tr>
                <td>" . htmlspecialchars($row['id']) . "</td>
                <td>";
                
                // Display image if available
                if (!empty($row['image']) && file_exists($row['image'])) {
                    echo "<img src='" . htmlspecialchars($row['image']) . "' width='80' height='80' alt='Product Image'>";
                } else {
                    echo "<p>No Image</p>";
                }
                
        echo    "</td>
                <td>" . htmlspecialchars($row['name']) . "</td>
                <td>" . htmlspecialchars($row['product_brand']) . "</td>
                <td>" . htmlspecialchars($row['description']) . "</td>
                <td>$" . htmlspecialchars($row['price']) . "</td>
                <td>" . htmlspecialchars($row['barcode']) . "</td>
                <td>
                    <a href='edit_product.php?id=" . $row['id'] . "' class='btn btn-warning btn-sm'>Edit</a>
                    <a href='delete_product.php?id=" . $row['id'] . "' class='btn btn-danger btn-sm' onclick='return confirm(\"Are you sure?\")'>Delete</a>
                </td>
              </tr>";
    }
    echo "</tbody></table>";
} else {
    echo "<p class='text-danger text-center'>No products available.</p>";
}

echo "</div>";
?>

<div class="text-center mt-3">
    <a href="add_product.php" class="btn btn-success">Add Product</a>
</div>

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
