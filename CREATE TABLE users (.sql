CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100),
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- Always store hashed passwords!
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);