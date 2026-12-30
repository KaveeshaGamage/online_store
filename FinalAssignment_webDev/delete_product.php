<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>delete products</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
<?php
session_start();
if ($_SESSION['role'] != 'admin') {
    header("Location: login.php"); // Redirect to login if the user is not an admin
    exit();
}

// Include DB connection
include('db.php');

// Delete product
if (isset($_GET['id'])) {
    $product_id = $_GET['id'];

    $delete_query = "DELETE FROM products WHERE id = ?";
    $stmt = $conn->prepare($delete_query);
    $stmt->bind_param("i", $product_id);

    if ($stmt->execute()) {
        echo "<p>Product deleted successfully.</p>";
    } else {
        echo "<p>Error deleting product.</p>";
    }
} else {
    echo "<p>No product selected to delete!</p>";
}

echo "<a href='manage_product.php'>Go back to Admin Product Management</a>";
?>

</body>
</html>