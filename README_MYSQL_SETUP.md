# MySQL Setup for LUCT Reporting App Backend

This document provides instructions to set up the MySQL database for the LUCT Reporting App backend.

## Prerequisites

- MySQL server installed and running on localhost.
- MySQL user with privileges to create databases and tables.

## Database Configuration

- Database name: `luct_report`
- MySQL user: `root` (change in server.js if different)
- Password: `moabi1608`
- Host: `localhost`

## Setup Steps

1. Log in to MySQL server:

```bash
mysql -u root -p
```

2. Create the database if it does not exist:

```sql
CREATE DATABASE IF NOT EXISTS luct_report;
```

3. Exit MySQL:

```sql
exit;
```

4. Install the required Node.js packages if not already installed:

```bash
npm install mysql2 exceljs
```

5. Update the backend server code (`luct-report/server.js`) to use MySQL connection with the above credentials and to include Excel report generation.

6. Start the backend server:

```bash
node luct-report/server.js
```

The backend will automatically create the necessary tables and insert sample data if they do not exist.

## Notes

- Ensure the MySQL server is running before starting the backend.
- Adjust the MySQL user and password in `server.js` if different from the defaults.
- For production, consider securing passwords and using environment variables.

node luct-report/server.js
npm install mysql2 exceljs
mysql -u root -p
