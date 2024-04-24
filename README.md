[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/FVRcsrC3)
# CSE330
Joseph Islam 499141 i-joseph

Credits:
https://www.youtube.com/watch?v=vCOSTG10Y4o
This tutorial inspired a lot of the basics of my code as I learned nextjs w/ the app router.


Each block is >=25 minutes.
Website:
	1: Set up schema
	2: Set up DB connection, worked on single project page.
	3: Load the page. Identified file of issue -- something with the connection.
	4: Try to fix the mongodb connection... changed single to double quotes + installed aws4. narrowed down bug to "use client" and mongoose conflict
	5: Asked for help
	6: Got a response!!! Solved the issue. Was an "include as client component" issue. Then addressed db connection issue. .env.local loads to process.env.*, and is placed in project root, which parents src.
	7: Got chatGPT's advice on getting image from mongodb and displaying it with nextjs
	8: 2223329. Tried to figure out form uploading.
		...omg this project is really big...
		...I can do this...

	9: Make a form to upload a photo into the mongo db. 
	10: Make data model for project upload and fill it in and save it to mongodb.
		Then render the form on the webpage and test it.
		Encountered probable need for server action.
	11: Successfully found a way to send information from client component to 
		server action.
	12: Got some information into the db.
>	13: [asked]Get some information out of the db.
	14: Fixed!!! Got the image in to the db.
	15: Get some info out of the db.
	16: [Fixed uploading + Downloading]
	17: [Fixed uploading + Downloading]
	18: [Fixed uploading + Downloading]

	19: Pass Db Info to Client Components.
		Loaded db info into project individual page. Aligned with client componentws.
	20: Progressed Authentication.
	21: Successfully authenticated. 
	22: Establishing User in DB.
	23: Added middleware for isadmin checking.
	24: Beware circular imports. Alert as middleware error. Resolved.
	25: Tried to add isAdmin property from to OAuth authenticated user.
>	26: Continuing to try to add isAdmin property from OAuth authenticated user.
	26: tried to fix with oauth
	[4 hours oAuth Debugging]
	27: decided to scrap oauth
	28: completed register function.
	29: debugged
	30: debugged
	31: I think i resolved the bug.
		> import { fnname } from "path"
		> import componentname from "path"
	32: Fixed routing. now reroutes admin to homepage for non admins.
	33: Adjusted Navbar to respond to logins and permissions. Also added id to session for use with comments.
	34:
		sudo cp commentSection.jsx CommentSection.jsx
		Sorted out comment section nuance. 
	35:
		Fixed bug.

	36:
		Process comment as client component to enable interaction.
		Deleting works well enough. Edit function is... unnecessary. Implement again later if time.
		Known bug: Adding comments don't immediately re-render.
	37: Set up comment rendering.
	38: Fixed comments login form for conditional rendering.
	39: 
	
	+10 more blocks on formatting, tweaks, etc.
	+15 hours prior to this block log 
