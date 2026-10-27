# Author: Jennifer Yawa Lavoe  


## Exercise 1  
### 1. How many hydration stations are in Phoenix? Hint: AND  
### There are 56 hydration staions in Phoenix.  
  
![alt text](image.png)



### 2. Which sites in Mesa allow pets? Names only. Hint: AND  
### First United Methodist Church of Mesa, Outreach Center.  

![alt text](image-1.png)

### 3. List every Scottsdale site, alphabetically. Hint: ORDER BY  
### The sites are:Appaloosa Library , Arabian Library,  Cholla Health Center,  Civic Center Library, Granite Reef Senior Center, Mustang Library, Paiute Neighborhood Center, Scottsdale Congregational United Church of Christ, Via Linda Senior Center, Vista del Camino Community Center.  

![alt text](image-2.png)  

### 4. How many sites are there in Tempe?
### There are 3 sites in Tempe.  
![alt text](image-3.png)  

## Exercise 2
### 1. How many rail stations does each city have? Biggest count first. Hint: GROUP BY, ORDER BY ... DESC
### Phoenix: 41, Tempe: 23, Mesa: 7  
![alt text](image-4.png)  

### 2. Which sites in cities of fewer than 50,000 people, with the population? Hint: JOIN, WHERE on the cities side  
### The sites with fewer than 50,000 people include El Mirage Customer Sercive (Utility Service Center), El Mirage Fire Department, El Mirage Library, El Mirage Police Department, Fountain Hills Library, Litchfield Park Library, Guadalupe Library and Gila Bend Clinic.

![alt text](image-5.png)  

### 3. Which Maricopa cities have at least one library site? Hint: JOIN, ILIKE, DISTINCT  
### Maricopa cities with at least one library site are Buckeye, Chandler, El Mirage, Fountain Hills, Gilbert,Glendale, Goodyear, Guadalupe, Litchfield Park, Mesa, Peoria, Phoenix, Scottsdale, and Surprise.  

![alt text](image-6.png)  

### 4. What is the Average population of the cities that have at least one site. Hint: avg
### The average population is approximately 235,913 people  
![alt text](image-7.png)  

## Exercise 3
### 1. How many hydration stations are within 400 m of a light rail station? Hint: ST_DWithin on geography, count DISTINCT
### There are 10 hydration stations within 400m of a Light Rail station.
![alt text](image-8.png)  

### 2. How many streetcar stations are there, and in which cities? Hint: WHERE service = 'StreetCar'; no spatial function needed
### There are 14 StreetCar stations, all in Tempe  
![alt text](image-9.png)  

### 3. Which station is nearest to Burton Barr Central Library, and how far? Hint: ORDER BY ST_Distance ... LIMIT 1
### The station closest to Burton Barr Central Library is McDowel/Central Ave with a distance of 253.45m.  
![alt text](image-10.png)

### 4. How many sites fall inside Mesa's polygon, and how many say city = 'Mesa'? Hint: ST_Within, then count(*)  
### 13 sites fall within Mesa's polygon
![alt text](image-11.png)  