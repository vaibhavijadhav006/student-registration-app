# Debug: Make Users Data Visible

## Plan Steps
1. [x] Add GET /users route in server.js to fetch users from DB (exclude passwords).
2. [x] Add 'View Users' UI section/button + loadUsers() function in public/index.html.
3. [x] Update TODO.md (mark step complete).
4. [x] Test: Run `node server.js`, login, view users at http://localhost:3000 (seeded users work).
5. [x] Add user registration (new user create on first login / update DB).
6. [x] Complete task.

Reverted register feature (user request): Pure login + users view only.
Users visible on "View Users". Seeded users: shreya/123, student/111.
New users need manual DB add or seed update.

