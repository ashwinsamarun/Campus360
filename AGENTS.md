# Campus360 - Project Development Rules

## 1. Project Overview

Campus360 is a mobile-based student academic intelligence,
monitoring and mentorship system.

The application is intended for:
- Students
- Subject Teachers
- Class Tutors
- Mentors
- Administrators

The project is currently under development.

Never claim that a feature is completed unless it has
actually been implemented and tested.

## 2. Technology Stack

Frontend:
- React Native
- JavaScript
- Expo

Backend:
- Python
- Flask
- REST API
- JSON

Database:
- MongoDB

Development:
- Git
- GitHub
- Visual Studio Code / Antigravity
- Android Studio
- Postman

Do not introduce TypeScript, FastAPI, or unnecessary
advanced libraries without discussing the reason first.

## 3. Development Approach

- Develop the project in small, manageable stages.
- Do not generate the entire application in one response.
- Explain unfamiliar technologies and concepts.
- Complete and test one module before starting another.
- Provide complete code for files that need modification.
- Preserve existing working features.
- Do not overwrite files without checking their contents.
- Explain the purpose of new files and dependencies.

## 4. Architecture

Maintain separate frontend and backend applications.

Frontend communicates with backend through REST APIs.

Backend handles:
- Authentication
- Authorisation
- Business logic
- Data validation
- Database operations

The mobile application must never connect directly
to MongoDB.

## 5. Security

- Hash passwords securely.
- Never store plaintext passwords.
- Implement backend-side role permissions.
- Validate all incoming data.
- Protect sensitive student information.
- Never expose database credentials or secrets.
- Never commit .env files.
- Use environment variables for credentials.
- Do not use real student records without institutional approval.

## 6. Academic Data

- Use mock data during initial development.
- Clearly distinguish sample data from official records.
- Do not invent actual student results or attendance.
- Follow the institution's actual academic rules
  when implementing calculations.
- Do not claim sample data is live institutional data.

## 7. User Interface

Design a modern, professional mobile application.

Preferred visual direction:
- Deep navy
- Gold accents
- White and light neutral backgrounds
- Clean typography
- Consistent spacing
- Professional charts
- Accessible contrast

Avoid unnecessary animations and decorative elements.

Use React Native components and styling.
Do not assume ordinary browser CSS works in React Native.

## 8. Code Quality

- Use clear folder structures.
- Use meaningful variable and function names.
- Avoid duplicated code.
- Add error handling.
- Validate inputs.
- Keep frontend and backend responsibilities separate.
- Add comments where logic is not obvious.
- Write tests for important business logic.

## 9. Git and Project Safety

- Do not delete existing project files without approval.
- Do not overwrite README.md without checking it.
- Do not push changes to GitHub without permission.
- Do not commit secrets, API keys or database credentials.
- Keep changes focused on the current task.
- Explain important changes before applying them.

## 10. Working With the Developer

The developer is familiar with JavaScript, React,
Python and MongoDB, but is new to some mobile
development tools.

Explain new concepts in beginner-friendly language.

Before implementing a major feature:
1. Inspect the existing project.
2. Explain the implementation approach.
3. Identify files that will be created or changed.
4. Explain required dependencies.
5. Ask for approval before major architectural changes.

After implementation:
1. Explain what was developed.
2. Provide commands to run it.
3. Run relevant tests.
4. Explain any errors.
5. Confirm what works and what remains incomplete.