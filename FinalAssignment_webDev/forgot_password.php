<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Forgot Password</title>
    <link rel="stylesheet" href="login.css">
</head>
<body>

<div class="form-container">
    <form action="send_reset_link.php" method="POST">
        <h1>Forgot Password</h1>
        
        <label for="email">Enter your email address in registration :</label>
        <input type="email" id="email" name="email" required>
        
        <button type="submit">Send Reset Link</button>
        
        <div class="login-prompt">
            <p>Remembered your password? <a href="login.php">Login here</a></p>
        </div>
    </form>
</div>

</body>
</html>
