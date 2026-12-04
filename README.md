Task Management API

A REST I built with Node.js, Express and PostgreSql. You can get, edit , add and delete tasks and each task has a title, status and priority. project structure (routes, controllers, services, repo), validation and error handling. The tasks are stored in a PostgreSQL database, so they stay after the server restarts.


Endpoints

* GET /tasks - get all tasks
* GET /tasks/:id - get one task
* POST /tasks - add a task (send title, status and priority as JSON)
* PUT /tasks/:id - update a task (send title, status and priority as JSON)
* DELETE /tasks/:id - delete a task


Features 

Each task had a title, a status(todo, in-progres, done) and a priority(low, medium, high). Validate the id and the request body. Returns an message with the rights status code if the id is invalid, the title is empty, the stastus or priority is not allowed, or the task is not found. All errors are handled in one place. The code is split into routes, middleware, controllers, services, utils and repo folder for the SQL.


Built with

Node.js, Express and PostgreSQL(using the pg library).


Installation 

You need Node.js, npm and postgresSQL installed. Clone the repo with git clone https://github.com/aboodsamad/Intern-abdelrahman-samad-Task-Management-Api. Create database called taskdb and run this sql inside it to create the table:
CREATE TABLE tasks (
  id         INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title      TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'todo',
  priority   TEXT NOT NULL DEFAULT 'medium',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT tasks_status_check    CHECK (status IN ('todo', 'in-progress', 'done')),
  CONSTRAINT tasks_priority_check  CHECK (priority IN ('low', 'medium', 'high')),
  CONSTRAINT tasks_title_not_blank CHECK (btrim(title) <> '')
);

create a file called .env in the root of the project and put PORT = 4000 and DATABASE_URL. Start the server by running npm run dev. Open http://localhost:4000/tasks to see the tasks. Use Postman to try POST, PUT and DELETE.
