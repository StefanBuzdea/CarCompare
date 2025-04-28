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

 

SELECT * FROM Car LIMIT 4000;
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


DROP TABLE IF EXISTS reviews;

CREATE TABLE reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    car_id INT NOT NULL,
    user_id INT NOT NULL,
    username VARCHAR(50) NOT NULL,
    review TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    upvotes INT DEFAULT 0,
    downvotes INT DEFAULT 0,
    FOREIGN KEY (car_id) REFERENCES Car(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

SELECT * FROM reviews;

-- ACURA MDX -- 2021 - 2023
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(2, 1, 'StefanBuzdea', 'The new Acura MDX feels incredibly premium for its price point. The handling is smooth and responsive, and the updated interior with the 12.3-inch digital cluster really gives it a futuristic vibe.', 87, 12),
(2, 2, 'nuAdmin', 'I was genuinely surprised by how spacious and quiet the cabin is, especially on long drives. The third row is actually usable now, with enough legroom and headroom for adults.', 65, 8),
(2, 3, 'eu2', 'As someone who appreciates design, I love the aggressive front grille and the LED lighting system. It really makes a statement without trying too hard, and it turns heads wherever I go.', 78, 5),
(2, 4, 'salut', 'The 10-speed automatic transmission shifts effortlessly and the 3.5L V6 engine has more than enough power for everyday driving. It''s also surprisingly fuel-efficient for such a large SUV.', 53, 11),
(2, 5, 'JohnDoe', 'The Acura Precision Cockpit is a game-changer. It removes all analog distractions and focuses on digital clarity and ease of use, which makes every drive more engaging.', 91, 4),
(2, 6, 'Marla_02', 'I use the MDX daily for commuting and family errands, and it''s extremely versatile. From school pickups to weekend getaways, it handles everything with style and comfort.', 74, 10),
(2, 7, 'Ted Defoe', 'The sound insulation is top-notch; you barely hear anything from the outside. I also appreciate how intuitive the infotainment system has become compared to previous generations.', 46, 3),
(2, 8, 'TudorPri', 'The steering is incredibly precise thanks to the Electric Power Steering system. It almost feels like the car anticipates my inputs, which gives a lot of driving confidence.', 69, 6),
(2, 9, 'Robert_Toarba', 'I''m impressed with the safety features and the general build quality. Acura clearly didn’t cut any corners with this generation of MDX, and it shows.', 84, 2),
(2, 10, 'Ana_joy', 'Whether it’s a city drive or a long highway trip, the MDX is a joy to drive. The suspension absorbs bumps beautifully and the seats are super comfortable for all passengers.', 58, 7);

-- AUDI A3 Sportback -- 2008 - 2011
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(150, 1, 'StefanBuzdea', 'The 2008 Audi A3 Sportback still holds up surprisingly well today in terms of design and practicality. Its compact size makes it ideal for city driving, yet it feels stable and confident on the highway too.', 81, 7),
(150, 2, 'nuAdmin', 'I love the turbocharged 1.2L engine—it’s not the most powerful, but it offers great efficiency and a surprisingly lively drive. The manual gearbox is smooth and gives the car a very connected feel.', 66, 3),
(150, 3, 'eu2', 'One of the best things about this A3 is the build quality. Everything from the doors to the dashboard materials screams German precision, and it still feels solid after all these years.', 93, 6),
(150, 4, 'salut', 'The A3 Sportback strikes a perfect balance between sportiness and practicality. I use it daily for work and occasional trips, and it never lets me down, even after a decade of use.', 58, 10),
(150, 5, 'JohnDoe', 'It’s a classy little hatchback with premium touches that make it stand out in its class. I especially appreciate the fuel economy and the comfortable suspension for long rides.', 71, 8),
(150, 6, 'Marla_02', 'Despite its age, this Audi feels modern in many ways. The seats are supportive, visibility is excellent, and the styling still looks fresh and sleek.', 64, 5),
(150, 7, 'Ted Defoe', 'The handling is tight and composed, giving you a lot of confidence behind the wheel. Plus, the trunk space is actually pretty generous for a hatchback of this size.', 77, 4),
(150, 8, 'TudorPri', 'It’s not just a pretty face—the A3 Sportback is genuinely fun to drive. The turbocharged engine and light chassis give it a nimble character that’s hard to find in newer cars.', 85, 9),
(150, 9, 'Robert_Toarba', 'Audi really nailed the interior on this one. The materials are soft-touch, the layout is intuitive, and everything feels like it was designed with the driver in mind.', 88, 2),
(150, 10, 'Ana_joy', 'I bought it used and it still runs like a dream. It''s an excellent example of German engineering and proof that a well-maintained car can outlast expectations.', 90, 1);

-- BMW 3 Series Touring E91 -- 2008 - 2012
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(421, 1, 'StefanBuzdea', 'The E91 Touring is one of the most balanced wagons ever made. It drives like a proper BMW—tight, precise, and composed even on curvy mountain roads.', 92, 3),
(421, 2, 'nuAdmin', 'I’ve been using it as a daily for years and it never fails to impress me. Fuel efficiency is solid, the engine is smooth, and the rear-wheel drive layout makes every trip enjoyable.', 74, 6),
(421, 3, 'eu2', 'Build quality is superb; the cabin still feels premium after over a decade. Even the buttons and trim have aged well—nothing rattles, nothing feels cheap.', 81, 4),
(421, 6, 'Marla_02', 'It''s the perfect mix between practicality and sporty feel. You get enough cargo space for family trips without sacrificing driving dynamics.', 67, 5),
(421, 9, 'Robert_Toarba', 'The 6-speed automatic is surprisingly responsive and smooth. Pair that with excellent suspension tuning and you’ve got a refined and comfortable tourer.', 88, 7),
(421, 4, 'salut', 'The interior, although well-built, feels outdated by today’s standards. The iDrive system in particular is clunky and lacks modern functionality.', 41, 18),
(421, 5, 'JohnDoe', 'It lacks low-end torque, especially when fully loaded. You really have to push the engine to get any kind of performance out of it.', 36, 21),
(421, 7, 'Ted Defoe', 'Reliability has been hit-or-miss for me—had several issues with the fuel pump and rear suspension. Maintenance is also pricey, like all BMWs.', 52, 17),
(421, 8, 'TudorPri', 'Road noise can get annoying at higher speeds, especially on rough asphalt. I expected better insulation from a premium car.', 48, 14),
(421, 10, 'Ana_joy', 'While it''s fun to drive, the space in the back isn’t as generous as you''d expect from a wagon. Rear passenger legroom is really tight.', 45, 13);


-- CHEVROLET Blazer
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(704, 1, 'StefanBuzdea', 'The modern Blazer is a pleasant surprise. It offers bold styling, a comfortable cabin, and enough tech to compete with pricier rivals.', 84, 4),
(704, 2, 'nuAdmin', 'I’ve driven it on both highways and dirt roads, and it handles surprisingly well for its size. The ride is smooth and composed, with very little body roll.', 71, 7),
(704, 3, 'eu2', 'The cargo space is impressive, especially with the seats folded down. It’s great for weekend getaways, family trips, or even just hauling sports gear.', 77, 6),
(704, 7, 'Ted Defoe', 'It’s nice to see Chevrolet bring back a classic name with a modern twist. The interior is surprisingly refined for a Chevy SUV in this segment.', 69, 5),
(704, 10, 'Ana_joy', 'Love the aggressive front end and overall muscular design—it looks like it means business. Plus, the infotainment system is intuitive and fast.', 88, 3),
(704, 4, 'salut', 'For a vehicle this big, the base engine is seriously underwhelming. Acceleration feels sluggish, especially when fully loaded.', 42, 18),
(704, 5, 'JohnDoe', 'Fuel economy is just average for a midsize SUV, and I expected more from the 9-speed auto. The gearbox hesitates when downshifting.', 39, 15),
(704, 6, 'Marla_02', 'Rear visibility is poor, and it feels like a backup camera is a must rather than a luxury. Also, the rear seats could use a bit more cushioning.', 45, 12),
(704, 9, 'Robert_Toarba', 'Despite the cool looks, it doesn’t quite deliver the sporty driving experience the design promises. Steering feel is vague and uninspiring.', 50, 14),
(704, 8, 'TudorPri', 'I found the interior quality hit-or-miss—some materials are great, others feel budget. It doesn''t fully live up to the price tag.', 46, 13);


-- Cupra Formentor
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(925, 1, 'StefanBuzdea', 'The Cupra Formentor looks stunning from every angle—it''s one of the most stylish crossovers out there. It also handles corners like a hot hatch while still being practical for daily use.', 89, 4),
(925, 2, 'nuAdmin', 'The interior quality blew me away. Everything feels premium, from the stitched leather seats to the intuitive touchscreen system with gesture control.', 76, 5),
(925, 3, 'eu2', 'It’s the perfect blend of sport and efficiency. The plug-in hybrid version is great for city commuting, and I can switch to performance mode when I want to have fun.', 71, 6),
(925, 10, 'Ana_joy', 'I love the safety features Cupra added—blind spot monitoring, ACC, eCall—it makes me feel secure without being overwhelmed by tech.', 82, 3),
(925, 7, 'Ted Defoe', 'It genuinely feels like a premium European alternative to more expensive German brands. The design, performance, and features are all top-notch.', 84, 7),
(925, 4, 'salut', 'While the car looks great, the ride is a bit too stiff for everyday comfort. You feel every bump, especially on less-than-perfect roads.', 41, 18),
(925, 5, 'JohnDoe', 'The infotainment, while fancy, can be laggy at times and the gesture controls feel gimmicky. I ended up just using the steering wheel buttons instead.', 44, 16),
(925, 6, 'Marla_02', 'Rear seat space is not great considering the size of the vehicle. Taller passengers will definitely feel cramped on long trips.', 39, 20),
(925, 8, 'TudorPri', 'Fuel consumption in the non-hybrid version is higher than I expected. I feel like Cupra focused too much on style and forgot about economy.', 46, 14),
(925, 9, 'Robert_Toarba', 'The pricing is a bit ambitious for a new brand trying to enter the premium space. For the same money, you can get a more established German SUV.', 48, 15);

-- DODGE Challenger SRT Demon 170 -- 2023
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(973, 1, 'StefanBuzdea', 'The Demon 170 is pure madness on wheels. I’ve never experienced acceleration like this—it feels like launching a rocket every single time.', 96, 4),
(973, 2, 'nuAdmin', 'Dodge really went out with a bang. Over 1000 horsepower in a street-legal car is just insane, and the sound of that V8 is unforgettable.', 91, 5),
(973, 3, 'eu2', 'From the stance to the tires, everything screams drag strip performance. It''s a niche car, but a glorious farewell to an era of raw muscle.', 85, 3),
(973, 10, 'Ana_joy', 'The details are impressive—from the VIN-numbered “DEMON” badge to the unique wheels and widebody look. It''s a collector''s dream car.', 77, 2),
(973, 7, 'Ted Defoe', 'I love that it still comes with AC and a Harman Kardon system. Dodge didn’t strip it down like other performance cars—it’s fast and still livable.', 83, 6),
(973, 4, 'salut', 'Sure, it’s insanely fast, but it''s useless outside of a straight line. Turning and daily usability are just not its strong points.', 38, 22),
(973, 5, 'JohnDoe', 'It might be fast, but it’s also incredibly impractical. It drinks fuel like crazy and the ride quality is harsh even on decent roads.', 42, 19),
(973, 6, 'Marla_02', 'The design feels outdated compared to modern sports cars. It still looks like a brick—aggressive, but not elegant or aerodynamic.', 37, 17),
(973, 8, 'TudorPri', 'It’s banned by NHRA without upgrades, which says something. I love power, but I also want a car that meets racing safety standards out of the box.', 45, 20),
(973, 9, 'Robert_Toarba', 'For the price, you’re getting something wild, yes—but also something very one-dimensional. Not a great choice unless all you care about is drag racing.', 50, 15);


-- DACIA Duster -- 2021 - 2023
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(928, 1, 'StefanBuzdea', 'The new Duster looks modern and rugged. I love the Y-shaped LED lights and the improved infotainment system—it feels like a big step up from the older model.', 79, 6),
(928, 2, 'nuAdmin', 'For the price, there’s nothing that beats it in terms of practicality and off-road capability. It’s reliable, economical, and surprisingly fun to drive.', 84, 5),
(928, 3, 'eu2', 'I’ve owned several SUVs, but Duster is hands-down the best budget-friendly option out there. It handles snow, mud, and city driving without complaints.', 74, 4),
(928, 10, 'Ana_joy', 'I was shocked by how spacious and comfortable it is for long road trips. The updated armrest and touchscreen make daily driving much more enjoyable.', 81, 3),
(928, 7, 'Ted Defoe', 'I didn’t expect to get this much SUV for so little money. The new facelift makes it look sharp, and the driving experience is straightforward and honest.', 87, 2),
(928, 4, 'salut', 'Although it’s cheap, the build quality shows it. Lots of hard plastics inside and some parts feel like they might not last very long.', 43, 17),
(928, 5, 'JohnDoe', 'The 1.3L petrol engine is underpowered when fully loaded. It struggles during highway overtakes and sounds strained under pressure.', 39, 18),
(928, 6, 'Marla_02', 'The infotainment system is slow to respond sometimes. Also, there’s no wireless Android Auto or Apple CarPlay, which feels like a missed opportunity.', 46, 14),
(928, 8, 'TudorPri', 'Interior noise insulation is poor. At higher speeds, there’s a lot of wind and tire noise that makes long journeys tiring.', 42, 19),
(928, 9, 'Robert_Toarba', 'Rear visibility is limited and the base model lacks some essential features like parking sensors and cruise control. You have to pay extra for everything.', 40, 16);


-- CHEVROLET Captiva -- 2011-2023
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(772, 1, 'StefanBuzdea', 'The Captiva has a strong and bold look for a compact SUV. It’s spacious, practical, and handles surprisingly well on rough roads.', 78, 5),
(772, 2, 'nuAdmin', 'I’ve had the Captiva for a few years and it hasn’t let me down. The all-wheel-drive system works great in snow and the interior has everything you need.', 73, 7),
(772, 3, 'eu2', 'One of the few SUVs in this price range that still feels solid and offers real comfort for long drives. The seats are wide and the infotainment is user-friendly.', 69, 6),
(772, 10, 'Ana_joy', 'It''s a great family car with plenty of room for passengers and luggage. I also appreciate the visibility and higher driving position.', 83, 3),
(772, 7, 'Ted Defoe', 'The 2.4L engine is responsive enough for daily use and doesn’t feel underpowered unless you''re fully loaded. Overall, good bang for the buck.', 76, 4),
(772, 4, 'salut', 'The interior materials feel cheap and outdated. There are lots of hard plastics, and the fit and finish is not up to modern standards.', 44, 18),
(772, 5, 'JohnDoe', 'Fuel consumption is high for a vehicle of this size and power. I expected better economy from a newer generation SUV.', 42, 16),
(772, 6, 'Marla_02', 'Reliability is questionable. I’ve had repeated issues with the transmission and electric windows. Repairs weren’t cheap either.', 39, 19),
(772, 8, 'TudorPri', 'The infotainment system looks like it’s from 2005. It’s sluggish and lacks features like Android Auto or Apple CarPlay.', 47, 15),
(772, 9, 'Robert_Toarba', 'Handling is soft and uninspiring. Feels more like a van than an SUV when cornering, and the steering lacks feedback.', 40, 14);


-- CHRYSLER Crossfire Roadster - 2007-2008
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(837, 1, 'StefanBuzdea', 'The Crossfire Roadster feels like a hidden gem. The V6 engine pulls strong and the convertible top adds a lot of character for sunny days.', 93, 4),
(837, 2, 'nuAdmin', 'This car is an attention magnet. The design is unique, and it’s got a solid Mercedes-built feel under the American branding.', 66, 4),
(837, 3, 'eu2', 'Surprisingly agile and fun to drive, especially around corners. The seating position is low and sporty, perfect for weekend cruising.', 94, 3),
(837, 4, 'salut', 'The interior quality is unexpectedly good. It feels more German than American, and that’s a big plus for a car of its era.', 65, 3),
(837, 5, 'JohnDoe', 'Very underrated car. Not a speed monster, but great balance, clean lines, and that roadster feel makes it a joy to own.', 90, 8),
(837, 6, 'Marla_02', 'The automatic gearbox feels outdated and sluggish, especially during city driving. Would have preferred a manual.', 42, 15),
(837, 7, 'Ted Defoe', 'Visibility is not great with the top up. Rear window is small and blind spots are an issue when parking.', 55, 17),
(837, 8, 'TudorPri', 'Parts availability is a nightmare. Many components are borrowed from Mercedes but expensive and hard to source.', 44, 12),
(837, 9, 'Robert_Toarba', 'The car feels cramped inside. Not a good fit for tall drivers, and trunk space is minimal.', 41, 19),
(837, 10, 'Ana_joy', 'Fuel consumption is too high for a small roadster. Definitely not an efficient daily driver.', 39, 20);


-- CADILLAC Escalade - 2020 - 2023
INSERT INTO reviews (car_id, user_id, username, review, upvotes, downvotes)
VALUES
(655, 1, 'StefanBuzdea', 'The Cadillac Escalade is a true luxury SUV. Its powerful V8 engine offers a smooth and commanding driving experience, and the interior is an oasis of comfort with top-notch materials.', 92, 3),
(655, 2, 'nuAdmin', 'I love the tech in the Escalade! The 38-inch curved screen and the augmented reality navigation are a game-changer. Plus, the third-row legroom is a big improvement.', 89, 5),
(655, 3, 'eu2', 'This is the ultimate family vehicle. It has so much space, and the comfort level is unmatched. The rear entertainment system is perfect for keeping kids entertained on long trips.', 94, 2),
(655, 4, 'salut', 'The Escalade combines style and power seamlessly. The engine is incredibly responsive, and the drive feels smooth and effortless. It’s a joy to drive on both highways and city streets.', 90, 4),
(655, 5, 'JohnDoe', 'Cadillac has really stepped up their game with this new Escalade. The exterior design is bold, and the interior technology, especially the infotainment, is a huge improvement.', 88, 6),
(655, 6, 'Marla_02', 'While I love the luxury feel of the Escalade, I find the fuel economy to be less than ideal for a vehicle of this size. It’s a bit too thirsty for my taste.', 60, 18),
(655, 7, 'Ted Defoe', 'The driving experience in the Escalade is top-notch, but I’m not a fan of the price tag. It’s definitely one of the more expensive options out there, and I’m not sure it justifies the cost.', 55, 20),
(655, 8, 'TudorPri', 'The rear seats are incredibly spacious, but the tech feels a bit overwhelming at first. It took me a while to get used to all the features and screens in the cabin.', 62, 16),
(655, 9, 'Robert_Toarba', 'The Escalade is an absolute beast in terms of power. The V8 engine gives it amazing acceleration, and it feels incredibly stable on the road, even with the large size.', 79, 12),
(655, 10, 'Ana_joy', 'It’s a beautiful car, no doubt, but I’m not convinced about the long-term reliability. I’ve heard a few complaints about electronics malfunctioning after a few years of use.', 45, 22);


CREATE TABLE review_votes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    review_id INT NOT NULL,
    vote_type ENUM('upvote', 'downvote'),
    UNIQUE (user_id, review_id),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE
);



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

