CREATE DATABASE IF NOT EXISTS carcompare_db;

USE carcompare_db;

-- DROP TABLE Car; 

CREATE TABLE IF NOT EXISTS Car (
    id INT PRIMARY KEY AUTO_INCREMENT,
    brand VARCHAR(150),
    model VARCHAR(255),
    production_years VARCHAR(255),
    from_year INT,
    to_year INT,
    body_style VARCHAR(255),
    segment VARCHAR(150),
    title VARCHAR(255),
    description TEXT,
    engine_specs_title VARCHAR(255),
    cylinders VARCHAR(150),
    displacement VARCHAR(150),
    power VARCHAR(150),
    torque VARCHAR(150),
    fuel_system VARCHAR(200),
    fuel VARCHAR(150),
    fuel_capacity VARCHAR(150),
    top_speed VARCHAR(150),
    drive_type VARCHAR(150),
    gearbox VARCHAR(150),
    front VARCHAR(150),
    rear VARCHAR(150),
    tire_size VARCHAR(150),
    length VARCHAR(150),
    width VARCHAR(150),
    height VARCHAR(150),
    front_rear_track VARCHAR(150),
    wheelbase VARCHAR(150),
    cargo_volume VARCHAR(150),
    unladen_weight VARCHAR(150),
    highway VARCHAR(150),
    combined VARCHAR(150),
    acceleration VARCHAR(150),
    aerodynamics VARCHAR(150),
    city VARCHAR(150),
    ground_clearance VARCHAR(150),
    gross_weight_limit VARCHAR(150),
    brand_url VARCHAR(255),
    brand_logo_url VARCHAR(255),
    model_url VARCHAR(255),
    image_urls TEXT,
    image_file_names TEXT,
    dir_path VARCHAR(255),
    total_images INT
);


CREATE TABLE Car_Without_Duplicates LIKE Car;

INSERT INTO Car_Without_Duplicates
SELECT * FROM Car 
WHERE id IN (
    SELECT MIN(id) FROM Car
    GROUP BY brand, model, from_year, to_year, body_style, engine_specs_title, power
);
-- SELECT * FROM Car_Without_Duplicates LIMIT 200;


DROP TABLE Car;
ALTER TABLE Car_Without_Duplicates RENAME TO Car;

-- SELECT COUNT(*) FROM Car;


-- prevenire duplicate in viitor
-- ALTER TABLE Car ADD UNIQUE(brand, model, from_year, to_year, body_style, engine_specs_title, power); 

-- verif ca nu mai exista duplicate
-- SELECT brand, model, from_year, to_year, body_style, engine_specs_title, power, COUNT(*) as duplicate_count
-- FROM Car
-- GROUP BY brand, model, from_year, to_year, body_style, engine_specs_title, power
-- HAVING COUNT(*) > 1;

 

SELECT * FROM Car LIMIT 300;
-- SELECT image_urls FROM Car LIMIT 10; 


-- Tabel pentru utilizatori
DROP TABLE USERS;
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    is_admin BOOLEAN DEFAULT FALSE
);

SELECT * FROM users;

UPDATE users
SET is_admin = TRUE
WHERE id = 1;


CREATE TABLE contact (
    id SERIAL PRIMARY KEY,
    user_id INTEGER,
    username VARCHAR(50),
    email VARCHAR(100),
    message TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM contact;

CREATE TABLE password_reset_tokens (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) NOT NULL,
    token VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

SELECT * FROM password_reset_tokens;

