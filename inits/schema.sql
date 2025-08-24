CREATE table IF NOT EXIST schools (
    id VARCHAR(80) PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    address VARCHAR(50) NOT NULL,
    latitude FLOAT,
    longitude FLOAT
);

TRUNCATE TABLE schools;

INSERT INTO schools 
(id, name, address, latitude, longitude) 
VALUES
(uuid(), "Bright Future Academy", "123 Main Street, Springfield", 28.7041, 77.1025),
(uuid(), "Riverdale High School", "456 Lake View Road, Riverdale", 19.0760, 72.8777),
(uuid(), "Evergreen Public School", "12 Green Park Colony, Bhopal", 23.2599, 77.4126),
(uuid(), "Golden Horizon School", "78 Sunrise Avenue, Jaipur", 26.9124, 75.7873),
(uuid(), "Hilltop Convent School", "99 Mountain Road, Shimla", 31.1048, 77.1734),
(uuid(), "Silver Oaks School", "5 Woodland Drive, Dehradun", 30.3165, 78.0322),
(uuid(), "Starlight Academy", "Plot No. 45, Galaxy Nagar, Pune", 18.5204, 73.8567),
(uuid(), "Greenfield International School", "22 Sector-11, Chandigarh", 30.7333, 76.7794),
(uuid(), "Maple Leaf High School", "88 Maple Street, Lucknow", 26.8467, 80.9462),
(uuid(), "Blue Sky Public School", "14 Sunshine Road, Hyderabad", 17.3850, 78.4867),
(uuid(), "Lotus Valley School", "Sector 126, Noida", 28.5355, 77.3910),
(uuid(), "Heritage World School", "MG Road, Gurgaon", 28.4595, 77.0266),
(uuid(), "Sunshine Convent", "Civil Lines, Nagpur", 21.1458, 79.0882),
(uuid(), "Global Wisdom Academy", "Andheri West, Mumbai", 19.2183, 72.9781),
(uuid(), "Crystal Springs School", "VIP Road, Guwahati", 26.1445, 91.7362),
(uuid(), "Mount Carmel Academy", "Frazer Town, Bengaluru", 12.9716, 77.5946),
(uuid(), "Sacred Heart High School", "Marine Drive, Kochi", 9.9312, 76.2673),
(uuid(), "Pinewoods International", "Rajpur Road, Mussoorie", 30.4559, 78.0707),
(uuid(), "Oakridge Global School", "Madhapur, Hyderabad", 17.4483, 78.3915),
(uuid(), "Cambridge Valley School", "Park Street, Kolkata", 22.5726, 88.3639);




