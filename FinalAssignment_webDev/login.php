<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Login</title>
    <link rel="stylesheet" href="login.css">
</head>
<body>

<div class="form-container">
    <form action="login_action.php" method="POST">
        <h1>Login</h1>
        
        <label for="email">Email:</label>
        <input type="email" id="email" name="email" required>
        
        <label for="password">Password:</label>
        <input type="password" id="password" name="password" required>
        
        <button type="submit">Login</button>
        
        <div class="forgot-password">
            <p><a href="forgot_password.php">Forgot your password?</a></p>
        </div>
        
        <div class="login-prompt">
            <p>Don't have an account? <a href="register.php">Register here</a></p>
        </div>
    </form>
</div>

</body>
</html>
