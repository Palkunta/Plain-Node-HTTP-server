// http module can help us to create http server
const http = require('http');

// Step 1 : we would like to setup a basic http server
    // for that we need two things :
        // 1. port number : which is a number that is used to identify a specific process to which an internet or other network message is to be forwarded when it arrives at a server
        // 2. IP Address : which is a unique string of characters that identifies each computer using the Internet Protocol to communicate over a network
  
const port = 3000;

// Step 2 : we need to create a server using http module

// createServer() function returns an instance of http.Server. The function is used to create a new HTTP server and is typically used to handle incoming requests and send responses back to the client. The function takes a callback function as an argument, which is called every time a request is made to the server. The callback function receives two arguments: the request object (req) and the response object (res). The request object contains information about the incoming request, such as the URL, headers, and body, while the response object is used to send a response back to the client.

// The createServer() function is commonly used in Node.js to create a simple HTTP server that can handle requests and send responses. It allows developers to build web applications, APIs, and other server-side applications using JavaScript.

// all of  the logic for facilitating an http connection is already implemented in the http module, we don't have to now setup a TCP connection,3-way handshake, etc. we can just use the createServer() function to create a server and handle incoming requests and send responses back to the client.
// Eveything is already handled by NodeJS . NodeJS is built on top of the V8 JavaScript engine and provides a runtime environment for executing JavaScript code outside of a web browser. It includes a built-in http module that allows developers to create HTTP servers and handle incoming requests and send responses back to the client. The http module abstracts away the complexities of setting up TCP connections, handling 3-way handshakes, and other low-level details of network communication, making it easier for developers to build web applications and APIs using JavaScript.

//const server = http.createServer() ; // creating a new instance of http.Server
// but it is not in running state yet, we need to call the listen() function to start the server and make it listen for incoming requests on a specific port and IP address. The listen() function takes two arguments: the port number and the IP address. Once the server is listening, it will be able to handle incoming requests and send responses back to the client.


// To make the sever running , we need to call the listen() function and pass the port number and IP address as arguments. The listen() function will start the server and make it listen for incoming requests on the specified port and IP address. Once the server is listening, it will be able to handle incoming requests and send responses back to the client.

// we need to attach port number because it is used to identify a specific process to which an internet or other network message is to be forwarded when it arrives at a server. The IP address is used to identify the server on the network and allows clients to connect to it. By specifying the port number and IP address, we can ensure that our server is accessible to clients and can handle incoming requests properly.

// server is what ? a process. Whenever this process is going to run , we need to specify the port number and IP address so that the server can listen for incoming requests on that specific port and IP address. The server will be able to handle incoming requests and send responses back to the client once it is running and listening on the specified port and IP address.
// how we can attach port number and IP address to the server ? we can use the listen() function to start the server and make it listen for incoming requests on a specific port and IP address. The listen() function takes two arguments: the port number and the IP address. Once the server is listening, it will be able to handle incoming requests and send responses back to the client.

// listen() function is available on the http.Server instance that we created using the createServer() function. We can call the listen() function on the server instance and pass the port number and IP address as arguments to start the server and make it listen for incoming requests.

// listen() takes 2 parameters : port number and a callback function that will be called when the server starts listening for incoming requests. The callback function is optional, but it can be used to log a message or perform any other actions when the server starts listening.

// server.listen(port, () => {
//     // this callback function will be called when the server starts listening for incoming requests
//     console.log(`Server is listening on port ${port}`);
// });  


// to make an http connection happen, we need a client. The client can be a web browser, a mobile app, or any other software that can send HTTP requests. The client will send an HTTP request to the server, and the server will process the request and send back an HTTP response. The client and server communicate using the HTTP protocol, which defines how messages are formatted and transmitted over the network. The client initiates the connection by sending a request to the server, and the server responds with the appropriate data or resources based on the request.

// as a backend developer, our client can be a web browser, a mobile app, or any other software that can send HTTP requests. We can use tools like Postman or curl to send HTTP requests to our server and test its functionality. The client will send an HTTP request to the server, and the server will process the request and send back an HTTP response. The client and server communicate using the HTTP protocol, which defines how messages are formatted and transmitted over the network. The client initiates the connection by sending a request to the server, and the server responds with the appropriate data or resources based on the request.

// what postman is ? Postman is a popular API testing tool that allows developers to send HTTP requests to a server and receive responses. It provides a user-friendly interface for creating and managing API requests, making it easier for developers to test and debug their APIs. With Postman, developers can quickly create and send requests, view responses, and analyze the results to ensure that their APIs are working correctly. It also supports features like authentication, environment variables, and automated testing, making it a powerful tool for API development and testing.

// best part about postman is that it can act as a client to send HTTP requests to our server and test its functionality. We can use Postman to create and send requests to our server, view the responses, and analyze the results to ensure that our server is working correctly. It provides a user-friendly interface for creating and managing API requests, making it easier for developers to test and debug their APIs. With Postman, we can quickly create and send requests, view responses, and analyze the results to ensure that our APIs are working correctly. It also supports features like authentication, environment variables, and automated testing, making it a powerful tool for API development and testing.

// as of now in our server, we have not defined any routes or endpoints to handle incoming requests. So, when we send a request to our server using Postman, we will receive a default response from the server indicating that the requested resource was not found. To handle specific routes and endpoints, we need to define them in our server code and implement the appropriate logic to process incoming requests and send back responses. This can be done using frameworks like Express.js or by manually handling routes and endpoints in our server code.
// as of now in our server logic , we have not defined any logic for Rest API . like what should happen when somebody makes a GET request to the / endpoint or a POST request to the /users endpoint. We need to define the logic for handling these requests and sending back appropriate responses. This can be done using frameworks like Express.js or by manually handling routes and endpoints in our server code. Once we have defined the logic for handling requests, we can test our server using Postman by sending requests to the defined endpoints and verifying that we receive the expected responses.

// we need to write some logic for responding to incoming requests. For example, we can define a route for the root endpoint (/) and send a response back to the client when a GET request is made to that endpoint. We can also define routes for other endpoints and handle different types of requests (e.g., POST, PUT, DELETE) as needed. This logic can be implemented using frameworks like Express.js or by manually handling routes and endpoints in our server code. Once we have defined the logic for handling requests, we can test our server using Postman by sending requests to the defined endpoints and verifying that we receive the expected responses. 

// http.createServer() function can also take a callback function as an argument, which will be called every time a request is made to the server. The callback function receives two arguments: the request object (req) and the response object (res). The request object contains information about the incoming request, such as the URL, headers, and body, while the response object is used to send a response back to the client. This allows us to define our logic for handling incoming requests and sending back responses directly within the createServer() function. We can use this callback function to implement our REST API logic and handle different types of requests (e.g., GET, POST, PUT, DELETE) as needed.

// const server = http.createServer( async (req,res) => {
//     // this callback function will be called every time a request is made to the server
//     console.log("Request received"); // this will log a message to the console every time a request is made to the server
//     res.end("Hello World"); // this will send a response back to the client with the message "Hello World"
// });

// res.end() function is used to send a response back to the client and end the response process. It takes a string or a buffer as an argument, which will be sent as the response body to the client. In this case, we are sending the string "Hello World" as the response body. Once res.end() is called, the server will send the response back to the client and close the connection.
// Once res.end() is called, the server will send the response back to the client and close the connection. This is important because it allows us to send a response back to the client and indicate that we have finished processing the request.
// server.listen(port, () => {
//     // this callback function will be called when the server starts listening for incoming requests
//     console.log(`Server is listening on port ${port}`);
// });


// what if we want to respond in different ways based on the type of request (e.g., GET, POST, PUT, DELETE) or the endpoint being requested? We can use the request object (req) to access information about the incoming request, such as the HTTP method and the URL. Based on this information, we can implement conditional logic in our callback function to handle different types of requests and endpoints accordingly. For example, we can check if the request method is GET and the URL is /, and then send a specific response back to the client. This allows us to create a more dynamic and functional server that can handle various types of requests and endpoints.

const server = http.createServer( async (req,res) => {
    console.log("Request received"); 
    
    if(req.url == "/users" && req.method == "GET") res.end("GET request received for /users endpoint");
    else if(req.method == "POST"){
         // in post request , lets send 201 as our response status code to indicate that a new resource has been created successfully. We can set the status code using the res.statusCode property before calling res.end(). For example, we can set res.statusCode = 201; before sending the response back to the client. This will indicate to the client that the POST request was successful and a new resource has been created.
         // res.writeHead() is another method that can be used to set the status code and headers of the response. It takes two arguments: the status code and an object containing the headers. For example, we can use res.writeHead(201, { 'Content-Type': 'application/json' }); to set the status code to 201 and specify that the response body will be in JSON format. This allows us to provide more information about the response and ensure that the client can properly interpret it.
         res.writeHead(201);
        res.end("POST request received");
    }
    else if(req.method == "PUT") res.end("PUT request received");
    else if(req.method == "DELETE") res.end("DELETE request received");
    else res.end("Unsupported request method");
    // similarly, we can also check the URL of the request using req.url and implement logic based on the requested endpoint. For example, we can check if req.url is equal to /users and then handle the request accordingly. This allows us to create a more dynamic and functional server that can handle various types of requests and endpoints.
});

server.listen(port, () => {
    // this callback function will be called when the server starts listening for incoming requests
    console.log(`Server is listening on port ${port}`);
});

// hot reloading is a feature that allows developers to see the changes they make to their code in real-time without having to manually restart the server. This can be achieved using tools like nodemon, which automatically restarts the server whenever it detects changes in the code. With hot reloading, developers can quickly iterate on their code and see the results immediately, improving productivity and reducing development time. It is especially useful during the development phase when frequent changes are being made to the codebase.
