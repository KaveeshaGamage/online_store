<?php
session_start();
if (!isset($_SESSION['role']) || $_SESSION['role'] != 'admin') {
    header("Location: login.php");
    exit();
}

include('db.php'); // Database connection
include('admin_navbar.php'); // Navbar

// Handle role update
if ($_SERVER["REQUEST_METHOD"] == "POST" && isset($_POST['update_role'])) {
    $user_id = $_POST['user_id'];
    $new_role = $_POST['role'];

    $update_query = "UPDATE users SET role = ? WHERE id = ?";
    $stmt = $conn->prepare($update_query);
    $stmt->bind_param("si", $new_role, $user_id);

    if ($stmt->execute()) {
        echo "<p>User role updated successfully.</p>";
    } else {
        echo "<p>Error updating role.</p>";
    }
}

// Handle user deletion
if (isset($_GET['delete_id'])) {
    $delete_id = $_GET['delete_id'];

    // Prevent the logged-in admin from deleting themselves
    if ($delete_id == $_SESSION['id']) {
        echo "<p>You cannot delete your own account.</p>";
    } else {
        $delete_query = "DELETE FROM users WHERE id = ?";
        $stmt = $conn->prepare($delete_query);
        $stmt->bind_param("i", $delete_id);

        if ($stmt->execute()) {
            echo "<p>User deleted successfully.</p>";
        } else {
            echo "<p>Error deleting user.</p>";
        }
    }
}

// Fetch all users
$user_query = "SELECT * FROM users";
$user_result = $conn->query($user_query);
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Manage Users</title>
    <link rel="stylesheet" href="manage_users.css">
</head>
<body>

<div class="container">
    <h1>Manage Users</h1>
    <?php if ($user_result->num_rows > 0): ?>
        <table border="1">
            <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
            </tr>
            <?php while ($row = $user_result->fetch_assoc()): ?>
                <tr>
                    <td><?= $row['id']; ?></td>
                    <td><?= $row['email']; ?></td>
                    <td>
                        <form method="post" action="manage_user.php">
                            <input type="hidden" name="user_id" value="<?= $row['id']; ?>">
                            <select name="role">
                                <option value="admin" <?= $row['role'] == 'admin' ? 'selected' : ''; ?>>Admin</option>
                                <option value="user" <?= $row['role'] == 'user' ? 'selected' : ''; ?>>User</option>
                            </select>
                            <button type="submit" name="update_role">Update</button>
                        </form>
                    </td>
                    <td>
                        <?php if ($row['email'] != $_SESSION['email']): ?>
                            <a href="manage_users.php?delete_id=<?= $row['id']; ?>" onclick="return confirm('Are you sure you want to delete this user?');">Remove</a>
                        <?php else: ?>
                            <span style="color:gray;">Cannot delete yourself</span>
                        <?php endif; ?>
                    </td>
                </tr>
            <?php endwhile; ?>
        </table>
    <?php else: ?>
        <p>No users available.</p>
    <?php endif; ?>
</div>

</body>
</html>
