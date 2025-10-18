import express from 'express';
const port = process.env.PORT || 3001;
 
// create an express app
const app = express();

const employeeList = [
  { id: 1, name: 'John Doe', position: 'Software Engineer' },
  { id: 2, name: 'Jane Smith', position: 'Project Manager' },
];


app.use(express.json());
 
// Middleware to log various examples of request properties
app.use((req, res, next) => {
  console.log(`${req.method} `);
  console.log(`${req.method} ${req.url}  `);
  console.log(`${req.method} request made at ${req.url} -- Body: ${JSON.stringify(req.body)} `);
  next();
});

// Basic routes (moved outside middleware)
app.get('/about', (req, res) => {
  res.send('About Page');
});
app.post('/submit', (req, res) => {
  res.send('Form Submitted');
});
app.put('/update', (req, res) => {
  res.send('Update Successful');
});
app.delete('/delete', (req, res) => {
  res.send('Delete Successful');
});


let employees = [ 
  { id: 1, name: 'John Doe', position: 'Software Engineer' },
  { id: 2, name: 'Jane Smith', position: 'Project Manager' },
];

app.get('/api/employees', (req, res) => {
  res.json(employees);
});

app.get('/api/employees/:id', (req, res) => {
  const { id } = req.params;
  const employee = employees.find(emp => emp.id == id);
  
  if (!employee) {
    return res.status(404).json({ error: 'Employee not found' });
  }
  
  res.json(employee);
});

app.post('/api/employees', (req, res) => {
  const { employee_id, name, email } = req.body;
  const newEmployee = { employee_id, name, email };
  employees.push(newEmployee);
  res.status(201).json(newEmployee);
});

app.put('/api/employees/:employee_id', (req, res) => {
  const { employee_id } = req.params;
  const { name, email } = req.body;
  const updatedEmployee = { employee_id, name, email };
  employees = employees.map(employee => 
    (employee.employee_id === employee_id ? updatedEmployee : employee)
  );
  res.json(updatedEmployee);
});

app.delete('/api/employees/:employee_id', (req, res) => {
  const { employee_id } = req.params;
  employees = employees.filter(employee => employee.employee_id !== employee_id);
  res.status(204).send();
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Set server to listen on port and console log it is running
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// Error handling middleware - catches any errors thrown by routes
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// 404 handler should be the last middleware in your file. It only runs if no other route matched the request.
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

//export app
export default app;


