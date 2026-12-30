<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        /* General Body Styles */
body {
    font-family: 'Arial', sans-serif;
    background: url('bg pic/images1.jpg') no-repeat center center fixed;
    background-size: cover;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column; /* Stack content vertically */
    height: 100vh;
}

/* Container for User Dashboard */
.container {
    margin-top: 30px;
    padding: 20px;
    background-color: rgba(255, 255, 255, 0.9); /* Semi-transparent background for better readability */
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    max-width: 1200px;
    margin-left: auto;
    margin-right: auto; /* Center the container */
}

/* Title and Headers */
h1 {
    font-size: 2.5rem;
    font-weight: bold;
    color: #2c3e50;
    margin-bottom: 20px;
}

h2 {
    font-size: 2rem;
    margin-top: 30px;
    color: #2c3e50;
}

/* Product Listing */
.product {
    background-color: #fff;
    border: 1px solid #ddd;
    border-radius: 10px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease-in-out;
}

.product h3 {
    font-size: 1.8rem;
    color: #34495e;
}

.product p {
    font-size: 1rem;
    color: #7f8c8d;
}

.product img {
    width: 100px;
    border-radius: 5px;
    margin-top: 10px;
}

.product button {
    margin-top: 15px;
}

/* Product Card Hover Effect */
.product:hover {
    background-color: #ecf0f1;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Button Styling */
.product .btn-primary {
    background-color: #3498db;
    border: none;
    padding: 10px 20px;
    border-radius: 5px;
    font-weight: bold;
    color: #fff;
}

.product .btn-primary:hover {
    background-color: #2980b9;
}

/* No Products Available */
.no-products {
    font-size: 1.2rem;
    color: #e74c3c;
    text-align: center;
}

/* Media Query for Responsiveness */
@media (max-width: 768px) {
    .container {
        padding: 15px;
    }

    .product {
        margin-bottom: 15px;
    }

    h1 {
        font-size: 2rem;
    }

    h2 {
        font-size: 1.5rem;
    }
}

    </style>
</head>
<body>
    
</body>
</html>