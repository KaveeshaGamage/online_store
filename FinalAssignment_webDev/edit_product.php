<?php
session_start();
if ($_SESSION['role'] != 'admin') {
    header("Location: login.php"); // Redirect if not admin
    exit();
}

// Include database connection
include('db.php');

// Fetch the product details
if (isset($_GET['id'])) {
    $product_id = $_GET['id'];
    $product_query = "SELECT * FROM products WHERE id = ?";
    $stmt = $conn->prepare($product_query);
    $stmt->bind_param("i", $product_id);
    $stmt->execute();
    $result = $stmt->get_result();

    if ($result->num_rows > 0) {
        $product = $result->fetch_assoc();
    } else {
        echo "<p>Product not found!</p>";
        exit();
    }
} else {
    echo "<p>No product selected!</p>";
    exit();
}

// Handle form submission for product update
if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $name = $_POST['name'];
    $product_brand = $_POST['product_brand'];
    $description = $_POST['description'];
    $price = $_POST['price'];
    $barcode = $_POST['barcode'];
    $admin_update = isset($_POST['admin_update']) ? 1 : 0;

    // Prepare update query
    $update_query = "UPDATE products SET name = ?, product_brand = ?, description = ?, price = ?, barcode = ?, admin_update = ? WHERE id = ?";
    $stmt = $conn->prepare($update_query);
    $stmt->bind_param("ssssssi", $name, $product_brand, $description, $price, $barcode, $admin_update, $product_id);

    if ($stmt->execute()) {
        echo "<p style='color: green;'>Product updated successfully!</p>";
        // Optional: Redirect back to admin dashboard after update
        // header("Location: admin_dashboard.php");
    } else {
        echo "<p style='color: red;'>Error updating product.</p>";
    }
}
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Edit Product</title>
    <link rel="stylesheet" href="edit_products.css">
   
</head>
<body>

<div class="container">
    <h1>Edit Product</h1>
    
    <form method="POST">
        <label for="name">Product Name:</label>
        <input type="text" id="name" name="name" value="<?php echo htmlspecialchars($product['name']); ?>" required>

        <label for="product_brand">Brand:</label>
        <input type="text" id="product_brand" name="product_brand" value="<?php echo htmlspecialchars($product['product_brand']); ?>" required>

        <label for="description">Description:</label>
        <textarea id="description" name="description" required><?php echo htmlspecialchars($product['description']); ?></textarea>

        <label for="price">Price:</label>
        <input type="number" step="0.01" id="price" name="price" value="<?php echo htmlspecialchars($product['price']); ?>" required>

        <label for="barcode">Barcode:</label>
        <input type="text" id="barcode" name="barcode" value="<?php echo htmlspecialchars($product['barcode']); ?>" required>

        <label>
            <input type="checkbox" name="admin_update" <?php echo $product['admin_update'] ? 'checked' : ''; ?>>
            Admin Update
        </label>

        <button type="submit">Update Product</button>
        <a href="admin_dashboard.php">Back to Dashboard</a>
    </form>
</div>

</body>
</html>
