# Use Case Diagram

![Test](figures/renders/use-case.png)

# Use Cases

## T: Template

### Description

A paragraph that captures the goal of the use case.

### Actors

Who this use case affects

### Preconditions

These are things that must be true before the use case can execute - they are constraints on the state of the system.

### Main Course

1. The steps in the use case

### Postconditions

These are things that must be true at the end of the use case / the outcome of the use case.

### Alternate Course

A list of alternatives to the main flow such as fail conditions.

## 1: Log In

### Description

A user enters their login details and will be logged in provided that their login details are correct.

### Actors

Logged out user

### Preconditions

The user has an account registered in the system.

### Main Course

1. The use case starts when the user is not logged in on the login / index page
2. The user enters their email and password into the input fields
3. The user submits the details
4. The system checks the database for the user requested
5. If the system finds a matching user and the user's details are correct
    1. The user is returned a session token and allowed access to API routes within their role's permissions
    2. The user is redirected to the courses dashboard
6. Else
    1. The system tells the user that their's login details are incorrect

### Postconditions

If the user successfully logs in, they must have a session.

## 2: Log Out

### Description

A user who is logged in can log out of their session.

### Actors

Logged in user

### Preconditions

The user has an account registered in the system. The user is logged in.

### Main Course

1. The use case starts when the user is logged in on any page
2. The user interacts with something that logs them out
3. The user is redirected to the login page

### Postconditions

The user must not be logged in to their session. They must not be able to access data they would otherwise be able to when logged in.

## 3: Update Code Editor Settings

### Description

A logged in user can update the settings of the code editor to change various aspects about it.

### Actors

Logged in users

### Preconditions

The user has an account registered in the system. The user is logged in. The user has access to a page that features a code editor.

### Main Course

1. The use case starts when the user is viewing a page that contains a code editor
2. The user clicks a UI element that opens a settings menu
3. The system gets the current settings from localstorage and displays it in the settings menu
4. The user can alter these settings, but it will not be applied yet
5. If the user has changed a setting and clicks the UI element to apply the settings 5. 1. The settings will be applied and reflected in the code editor 5. 2. The settings UI will close
6. Else if the user clicked the discard / close UI element or not changed anything before applying
    1. The settings UI will revert the settings to the previous ones
    2. The settings UI will close and no changes will occur to the editor

### Postconditions

The settings will reflect what the user selected. The settings will persist if the page is closed.

## 4: View Courses

### Description

A logged in user can view courses that they are enrolled in.

### Actors

Logged in students. Logged in teachers

### Preconditions

The user has an account registered in the system. The user is logged in.

### Main Course

1. The use case starts when the user views the courses dashboard
2. The system requests for a list of courses that the user is enrolled in
3. If the user is enrolled in some courses
    1. The system displays the courses on the dashboard
4. Else
    1. The system displays a message telling the user that they are not enrolled in any courses

### Postconditions

None

### Alternate Course

4.1: View Courses As Admin

## Alternative Flow 4.1: View Courses As Admin

### Description

A logged in admin can view any course in the system regardless of if they are enroleld in it.

### Actors

Logged in admins

### Preconditions

The system has an admin account that is registered. The admin is logged in.

### Main Course

1. The use case starts when the admin views the courses dashboard
2. The system requests for a list of all courses
3. If there are any courses in the system
    1. The system displays the courses on the dashboard
4. Else
    1. The system displays a message telling the admin that there are no courses in the system

### Postconditions

None

## 5: View Modules

### Description

A logged in student can view permitted modules contained in courses

### Actors

Logged in students

### Preconditions

The student has an account registered in the system. The student is logged in. The student is part of a course

### Main Course

1. The use case starts when the student enters into a course
2. The system requests for a list of modules contained within that course only as well as their contents, but only if the modules are marked as not hidden
3. If the course has modules
    1. The system displays the modules on the dashboard
4. Else
    1. The system displays a message telling the student that there are no modules in the course

### Postconditions

None

### Alternate Course

5.1: View Modules As Educator

## Alternative Flow 5.1: View Modules as Educator

### Description

A logged in educator can view all modules contained in courses

### Actors

Logged in admins. Logged in teachers

### Preconditions

The educator has an account registered in the system. The educator is logged in. The teacher is part of a course (not needed for admins)

### Main Course

1. The use case starts when the educator enters into a course
2. The system requests for a list of modules contained within that course only as well as their contents
3. If the course has modules
    1. The system displays the modules on the dashboard
    2. The system displays hidden modules visually differently to normal ones
4. Else
    1. The system displays a message telling the user that there are no modules in the course

### Postconditions

None

## 6: View Activities

### Description

A logged in user can view activities in courses they have access to.

### Actors

Logged in users

### Preconditions

The user has an account registered in the system. If the user is a student or teacher, they must be enrolled in the course. The activity must exist.

### Main Course

1. The use case starts when the user attempts to view an activity
2. The system requests the activity from the database
3. If the user is not a teacher or admin and the activity / module is hidden
    1. Do not return the activity
    2. Return an error
4. Else
    1. If the activity has hidden sections and the user is not a teacher or admin
        1. Remove those hidden sections and return the activity
    2. Else
        1. Return the activity
5. The user views the activity
   _extension point: 7: Solve Problem_
   _extension point: 8: Answer Lesson_

### Postconditions

The activity has been returned to the user with all relevant data redacted OR the user has been alerted that they do not have sufficient permissions / the activity does not exist.

## 7: Solve Problem

### Description

A logged in user can view activities in courses they have access to.

### Actors

Logged in users

### Preconditions

The user has an account registered in the system. If the user is a student or teacher, they must be enrolled in the course. The activity must exist.

### Main Course

1. The use case starts when the user attempts to view an activity
2. The system requests the activity from the database
3. If the user is not a teacher or admin and the activity / module is hidden
    1. Do not return the activity
    2. Return an error
4. Else
    1. If the activity has hidden sections and the user is not a teacher or admin
        1. Remove those hidden sections and return the activity
    2. Else
        1. Return the activity

### Postconditions

The activity has been returned to the user with all relevant data redacted OR the user has been alerted that they do not have sufficient permissions / the activity does not exist.
