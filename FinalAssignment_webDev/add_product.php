<?php
session_start();
if ($_SESSION['role'] != 'admin') {
    header("Location: login.php");
    exit();
}

include('db.php');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $name = $_POST['name'];
    $product_brand = $_POST['product_brand'];
    $description = $_POST['description'];
    $price = $_POST['price'];
    $barcode = $_POST['barcode'];

    // Handle Image Upload
    $target_dir = "uploads/";
    $image_name = basename($_FILES["image"]["name"]);
    $target_file = $target_dir . time() . "_" . $image_name; // Rename to prevent duplicate names

    if (move_uploaded_file($_FILES["image"]["tmp_name"], $target_file)) {
        // Insert product details with image path
        $query = "INSERT INTO products (name, product_brand, description, price, barcode, image) 
                  VALUES (?, ?, ?, ?, ?, ?)";
        $stmt = $conn->prepare($query);
        $stmt->bind_param("ssssss", $name, $product_brand, $description, $price, $barcode, $target_file);

        if ($stmt->execute()) {
            echo "<p>Product added successfully!</p>";
        } else {
            echo "<p>Error adding product.</p>";
        }
    } else {
        echo "<p>Error uploading image.</p>";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Add Product</title>
    <link rel="stylesheet" href="edit_products.css">
    
</head>
<body>
<div class="container">
<h2>Add New Product</h2>
<form action="add_product.php" method="post" enctype="multipart/form-data">
    <label>Name:</label>
    <input type="text" name="name" required><br>

    <label>Brand:</label>
    <input type="text" name="product_brand" required><br>

    <label>Description:</label>
    <textarea name="description" required></textarea><br>

    <label>Price:</label>
    <input type="number" name="price" required><br>

    <label>Barcode:</label>
    <input type="text" name="barcode" required><br>

    <label>Image:</label>
    <input type="file" name="image" accept="uploads/*" required><br>

    <button type="submit">Add Product</button>
    <a href="admin_dashboard.php">Back to Dashboard</a>
</form>
</div>
</body>
</html>
