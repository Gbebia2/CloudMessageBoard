# Overview

My goal as a software engineer was to build a real-world web application that talks to a live cloud service. This project, the 'Real-Time Team Message Board', demonstrates how to handle data operations and real-time updates using modern web tools.

The software is a simple chat application where anyone signed in can post, edit, or delete messages. It connects directly to Google Firestore, which means when one person posts, everyone else sees the update instantly without having to refresh the page.

I wrote this software specifically to prove I could handle all four main database actions (Create, Retrieve, Update, Delete) and implement the real-time feature, which is essential for collaborative apps.

[Software Demo Video](https://www.loom.com/share/6dc6ebc89c2149e39b3846fa9f1d9d85)

# Cloud Database

I am using **Google Firestore**, which is a flexible, document-based NoSQL cloud database that is part of the Firebase platform.

The database has one main collection called `messages`. Each item in this collection stores the following information:
`text`: The actual message content.
`user`: The anonymous name displayed (e.g., User-581).
`userId`: The unique ID provided by Firebase Authentication, which is used to check if a user is allowed to edit or delete the message.
`timestamp`: The exact time the message was posted or edited, which helps keep the messages in order.

# Development Environment

* **Programming Language:** JavaScript (for all the logic), HTML (for structure).
* **Libraries:** The Firebase SDK was used to handle authentication, connect to the database, and run all the data operations.
* **Tools:** I used a web browser to run and test the app and the Firebase Console to manage the database and security rules.

# Useful Websites

-   Firebase Official Documentation: The main source for all setup and code examples.
-   Firestore Real-Time Queries (`onSnapshot`): Essential for making the messages update instantly.
-   MDN Web Docs (JavaScript Reference): Helpful for event listeners and basic DOM manipulation.

# Future Work

I would improve the app by adding these things:

-   Give users a prompt to set their own nickname instead of the random "User-XXX."
-   Improve the security rules so that users can only edit or delete messages they created, not other people's posts.
-   Add a logout button so users can sign out of their anonymous session.