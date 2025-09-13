-- Create databases for each service
CREATE DATABASE hrms_auth;
CREATE DATABASE hrms_hr;
CREATE DATABASE hrms_employee;

-- Grant permissions
GRANT ALL PRIVILEGES ON DATABASE hrms_auth TO postgres;
GRANT ALL PRIVILEGES ON DATABASE hrms_hr TO postgres;
GRANT ALL PRIVILEGES ON DATABASE hrms_employee TO postgres;
