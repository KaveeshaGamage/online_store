<?php
// Include the database connection file
include('db.php');
date_default_timezone_set('Asia/Colombo');

// Check if the form is submitted
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $email = $_POST['email'];

    // Check if the connection is established
    if ($conn === null) {
        die("Database connection failed.");
    }

    // Check if the email exists in your users table
    $query = "SELECT * FROM users WHERE email = ?";
    if ($stmt = $conn->prepare($query)) {
        $stmt->bind_param('s', $email);
        $stmt->execute();
        $result = $stmt->get_result();

        // Check if email exists in the database
        if ($result->num_rows > 0) {
            // Generate reset token and expiry time
            $token = bin2hex(random_bytes(50)); // Generate a secure token
            $expiry = date("Y-m-d H:i:s", strtotime("+1 hour")); // Token expiry time (1 hour)
            
            // Insert the token into the database
            $update_query = "UPDATE users SET reset_token = ?, token_expiry = ? WHERE email = ?";
            if ($update_stmt = $conn->prepare($update_query)) {
                $update_stmt->bind_param('sss', $token, $expiry, $email);
                $update_stmt->execute();

                // Send reset link to user's email
                $reset_link = "http://finalassignment_webdev.test/reset_password.php?token=" . $token;

                $subject = "Password Reset Request";
                $message = "Click the following link to reset your password: \n" . $reset_link;
                $headers = "From: no-reply@onshop.com";

                if (mail($email, $subject, $message, $headers)) {
                    echo "A password reset link has been sent to your email.";
                } else {
                    echo "Error sending the email. Please try again later.";
                }
            } else {
                echo "Error updating the database. Please try again.";
            }
        } else {
            echo "Email not found.";
        }
    } else {
        echo "Database query failed.";
    }
}
?>
