
<?php
// Check if the token is valid
if (isset($_GET['token'])) {
    $token = $_GET['token'];
    include('db.php');
    date_default_timezone_set('Asia/Colombo');

    // Verify the token and expiry time
    $query = "SELECT * FROM users WHERE reset_token = ? AND token_expiry > NOW()";
    $stmt = $conn->prepare($query);
    $stmt->bind_param('s', $token);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        // Token is valid, show password reset form
        ?>
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="login.css">
</head>
<body>
<div class="form-container">
        <form action="update_password.php" method="POST">
            <h1>Reset Password</h1>
            <input type="hidden" name="token" value="<?php echo $token; ?>">
            <label for="password">New Password:</label>
            <input type="password" name="password" required>
            <label for="confirm_password">Confirm Password:</label>
            <input type="password" name="confirm_password" required>
            <button type="submit">Reset Password</button>
        </form>
      </div> 



    
</body>
</html>
<?php
    } else {
        echo "Invalid or expired token.";
    }
}
?>