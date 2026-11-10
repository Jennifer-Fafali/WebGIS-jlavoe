## Lab 03: Cool Corridors now with JS   
### Jennifer Yawa Lavoe  

1. What mooved: The four route cards were mooved out of html into js. JS now stores the route data in objects and an array, then builds the cards dynamically using routeCard() and drawRoutes().  

2. Mark's four requests:  
•  Mark wanted the broken route-card problem fixed, so the route information was moved into js as objects and array  
• The new Rio Salado Path was added as another object in the routes array, making it easy to add future routes without changing the HTML structure.  
• Travel time was added using minutesFor() and speedFor() so the cards can show different times for walking, biking, and driving.  
• The shade percentages were converted into ratings such as Good shade, Patchy shade, or Little shade, for easy understanding.  

3. Return. Pick one function you wrote and say what downstream stops working if it logs its answer instead of returning it:  
 The shadeRating() function returns shade ratings as “Good shade,” “Patchy shade,” or “Little shade” based on the route’s shade percentage. If it only logged the results instead of returning it, routeCard() would not receive that text, so the shade description shown on each route card would be 'undefined'


