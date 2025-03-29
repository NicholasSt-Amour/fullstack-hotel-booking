# e-Hotels

# CSI 2532 project: Winter 2025, group: 12
Final Repot available in 'Final_Report_CSI_2532.pdf' file.

# Setup:
- First, clone the project
```sh
   git clone https://github.com/glk-0/e-Hotels.git
  ```
## start front-end :
- navigate to the front-end of the project :
```sh
   cd client
  ```
- install node.js, npm, and react-router-dom if not installed already :
  ```sh
   npm install
   npm install react-router-dom
  ```
- run the React app :
   ```sh
   npm run dev
  ``` 
Go to the url created

Ensure Node.js is installed

## Database Setup: 
- run the sql code in the 'eHotelsDB-UPDATED.sql' file in your schema query tool
- the code should run on the 'public' schema by default, make sure to edit the 'set search_path= 'schema_name' ' to public for the code to work
- Make sure the DB is running while using the app
- if there's any issues with triggers while running the sql code, try running the code in the 'public' schema to avoid errors 

## start back-end: 
- navigate to the project side of the project : 
   ```sh
   cd ../server
  ```
- edit the DB information in the '.env_template' file and rename it to '.env' when done.
run the server :
```sh
   node index.js
  ```

Go to the url created
- Test if the server is running by reaching the endpoint /hotels
## End of Setup : 
If everything is working to this point, just refresh the front and enjoy navigating the web app 
## Notes for corrector : 
- An employee with Id=1 exists by default in the Database, a client needs to be created, when logging in to book a room. 


