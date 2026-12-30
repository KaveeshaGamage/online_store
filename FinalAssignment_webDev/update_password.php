<?php
// Start the session (if needed)
session_start();

// Check if the token is present
if (isset($_POST['token'], $_POST['password'], $_POST['confirm_password'])) {
    $token = $_POST['token'];
    $newPassword = $_POST['password'];
    $confirmPassword = $_POST['confirm_password'];

    // Validate that the passwords match
    if ($newPassword !== $confirmPassword) {
        echo "Passwords do not match.";
        exit;
    }

    // Include the database connection
    include('db.php');

    // Check if the token exists and is valid
    $query = "SELECT * FROM users WHERE reset_token = ? AND token_expiry > NOW()";
    if ($stmt = $conn->prepare($query)) {
        $stmt->bind_param('s', $token);
        $stmt->execute();
        $result = $stmt->get_result();

        // Check if the token is valid
        if ($result->num_rows > 0) {
            // Fetch user data (you may need to update user info later)
            $user = $result->fetch_assoc();

            // Hash the new password
            $hashedPassword = password_hash($newPassword, PASSWORD_DEFAULT);

            // Update the user's password in the database
            $updateQuery = "UPDATE users SET password = ?, reset_token = NULL, token_expiry = NULL WHERE reset_token = ?";
            if ($updateStmt = $conn->prepare($updateQuery)) {
                $updateStmt->bind_param('ss', $hashedPassword, $token);
                $updateStmt->execute();

                if ($updateStmt->affected_rows > 0) {
                    echo "Your password has been successfully reset. <a href='login.php'> go back to Login</a>";
                } else {
                    echo "Error updating the password. Please try again later.";
                }
            } else {
                echo "Error preparing the update query.";
            }
        } else {
            echo "Invalid or expired token.";
        }
    } else {
        echo "Error preparing the select query.";
    }
} else {
    echo "Missing required parameters.";
}
?>
zs