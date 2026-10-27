
-- Exercise 1
-- Question 1. How many hydration stations are in Phoenix? Hint: AND
SELECT COUNT(*) AS "hydration stations"
FROM cooling_centers
WHERE city ='Phoenix'
AND kind = 'Hydration Station';

-- Question 2. Which sites in Mesa allow pets? Names only. Hint: AND
SELECT name AS "Sites"
FROM cooling_centers
WHERE city = 'Mesa'
AND pets = 'Yes';

--Question 3. List every Scottsdale site, alphabetically. Hint: ORDER BY
SELECT name AS "Sites"
FROM cooling_centers
WHERE city = 'Scottsdale'
ORDER BY name ASC;

-- Question 4. How many sites are there in Tempe?
SELECT COUNT(*) AS "Sites"
FROM cooling_centers
WHERE city = 'Tempe';

-- Exercise 2
-- Question 1. How many rail stations does each city have? Biggest count first. Hint: GROUP BY, ORDER BY ... DESC
SELECT city, COUNT(name) AS "Rail stations"
FROM rail_stations
GROUP BY city
ORDER BY COUNT(*) DESC;

--Question 2. Which sites in cities of fewer than 50,000 people, with the population? Hint: JOIN, WHERE on the cities side
SELECT cc.name, cc.city, ct.pop_2020
FROM cooling_centers AS cc
JOIN cities AS ct
ON cc.city = ct.name
WHERE ct.pop_2020 < 50000
ORDER BY ct.pop_2020 DESC;

-- Question 3. Which Maricopa cities have at least one library site? Hint: JOIN, ILIKE, DISTINCT
SELECT DISTINCT ct.name
FROM cities AS ct
JOIN cooling_centers AS cc
ON ct.name =cc.city
WHERE ct.county ILIKE 'Maricopa'
AND cc.name ILIKE '%Library%'
ORDER BY ct.name;

--Question 4. What is the Average population of the cities that have at least one site. Hint: avg
SELECT ROUND(AVG(pop_2020),0) AS "Average Pop."
FROM (SELECT DISTINCT ct.name, ct.pop_2020 
FROM cities AS ct
JOIN cooling_centers AS cc
ON ct.name =cc.city
) AS city_sites;
	
-- Exercise 3
-- Question 1. How many hydration stations are within 400 m of a light rail station? Hint: ST_DWithin on geography, count DISTINCT
SELECT DISTINCT COUNT(id) AS "Hydration Stations"
FROM cooling_centers AS cc
JOIN rail_stations AS rst
ON ST_DWithin( cc.geom::geography,
				rst.geom::geography,
				400
			)
WHERE cc.kind ='Hydration Station'
AND rst.service = 'Light Rail';

-- Question 2. How many streetcar stations are there, and in which cities? Hint: WHERE service = 'StreetCar'; no spatial function needed
SELECT city, COUNT(name) AS "Streetcar Station"
FROM rail_stations
WHERE service = 'StreetCar'
GROUP BY city;

-- Question 3. Which station is nearest to Burton Barr Central Library, and how far? Hint: ORDER BY ST_Distance ... LIMIT 1
SELECT rst.name, ST_Distance(
				rst.geom::geography,
				cc.geom::geography
				) AS distance
FROM rail_stations AS rst
JOIN cooling_centers AS cc
USING (city)
WHERE cc.name = 'Burton Barr Central Library'
ORDER BY distance LIMIT 1;

--Question 4. How many sites fall inside Mesa's polygon, and how many say city = 'Mesa'? Hint: ST_Within, then count(*)
SELECT COUNT(*) AS "sites within Mesa"
FROM cooling_centers AS cc
JOIN cities as ct
ON ST_Within( cc.geom, ct.geom)
WHERE ct.name = 'Mesa';

SELECT COUNT(*)
FROM cities AS ct
JOIN cooling_centers AS cc
ON cc.city=ct.name
WHERE ct.name = 'Mesa';


























