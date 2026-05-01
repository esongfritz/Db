import { useState } from "react";

const COURSE_DATA = {
  title: "SWE 124: Database & MERISE I",
  subtitle: "A complete interactive course",
  topics: [
    {
      id: "intro",
      title: "Introduction to Databases",
      icon: "🗄️",
      subtopics: [
        {
          id: "fundamental-objectives",
          title: "Fundamental Objectives of a Database",
          content: `
**What is a Database?**

Imagine you run a school and you keep every student's name, age, and grades written on separate pieces of paper scattered around the office. Finding one student's record takes 20 minutes. Two staff members update the same record at the same time and create contradictions. Papers get lost. Someone from another department reads private records they shouldn't see.

A database solves all of this. It is an organised collection of related data stored so it can be retrieved, managed, and updated efficiently. But just storing data is not enough. A well-designed database must meet several fundamental objectives.

---

**1. Less Redundancy**

Redundancy means storing the same data in more than one place. If a student's name is stored in five different tables, and that student changes their name, you now need to update five places. If you miss one, you have inconsistent data.

A good database stores each piece of information in exactly one place. All other parts of the system that need it simply reference that one place. This is achieved through a process called normalisation, which we will study later.

*Real-life analogy:* A phone book does not write your address twice. It writes it once under your name, and anyone who needs your address looks it up there.

---

**2. Consistency**

Consistency means the data in the database must always be in a valid, correct state. If you record that a student's age is -5 or that an order total is -200 XAF, those values are impossible in the real world, so the database should reject them.

Consistency is enforced through rules called constraints. For example, a rule might say "age must be greater than 0" or "an order cannot reference a customer that does not exist."

*Real-life analogy:* A form at a government office that rejects your date of birth if you claim you were born in the future is enforcing consistency.

---

**3. ACID Properties**

ACID is an acronym that describes four guarantees a reliable database must provide, especially when something goes wrong mid-operation.

**Atomicity:** A transaction is all-or-nothing. Imagine you are transferring 5,000 XAF from Account A to Account B. The operation has two steps: deduct from A, then add to B. If the system crashes after step one, atomicity ensures the entire transaction is rolled back. You do not lose money into thin air.

**Consistency:** After any transaction, the database must remain in a valid state. No transaction should leave data in a broken or contradictory condition.

**Isolation:** If two people are accessing the database at the same time, one person's in-progress transaction should not interfere with the other's. Each transaction behaves as if it is the only one running.

**Durability:** Once a transaction is confirmed (committed), it stays confirmed. Even if the power goes out immediately after, the data is not lost because it has been saved to permanent storage.

*Real-life analogy:* ACID is like a bank. When you deposit money, the teller does not hand you a receipt and then secretly reverse the deposit. The transaction is atomic (it either happens fully or not), consistent (your balance stays valid), isolated (other customers' transactions do not affect yours mid-process), and durable (the record persists after you leave).

---

**4. Multiuser and Concurrent Access**

A database must allow multiple users to read and write data at the same time without corrupting it. A hospital database, for example, might have 50 nurses simultaneously updating patient records. Without proper concurrency control, two nurses might read the same record, each make a change, and the second one's save overwrites the first one's.

This is managed through locking mechanisms and the isolation property of ACID.

*Real-life analogy:* A shared Google Doc allows multiple people to edit at once. When two people type at the same time, the system coordinates their changes so nothing is lost.

---

**5. Multiple Views**

Different users need different views of the same data. A doctor needs to see a patient's full medical history. A receptionist needs to see only the patient's name and appointment time. An accountant needs to see only billing information.

A database can present multiple different views (called views or subschemas) of the same underlying data, tailored to each user's role and need.

*Real-life analogy:* A newspaper has one set of raw facts from which editors create different editions: the front page, the sports section, the business section. Same source, different presentations.

---

**6. Confidentiality and Integrity**

Confidentiality means that users can only access data they are authorised to see. A student should not be able to view another student's grades or a lecturer's salary.

Integrity means that data cannot be changed or corrupted by unauthorised users or system errors. The database enforces who can read, write, update, or delete specific data.

These are enforced through user roles, access permissions, and encryption.

*Real-life analogy:* A filing cabinet with different drawers locked with different keys. The finance drawer is only open to finance staff. The HR drawer is only open to HR staff.
          `,
          questions: [
            { q: "What does redundancy mean in a database context?", a: "Storing the same piece of data in more than one place, which causes problems when the data needs to be updated." },
            { q: "Give a real-life example of data redundancy.", a: "Writing a customer's phone number in both the orders table and the customer table. If the number changes, it must be updated in both places." },
            { q: "What does the A in ACID stand for?", a: "Atomicity — a transaction is all-or-nothing. It either completes fully or is fully rolled back." },
            { q: "What does the C in ACID stand for?", a: "Consistency — after any transaction, the database remains in a valid, rule-compliant state." },
            { q: "What does the I in ACID stand for?", a: "Isolation — concurrent transactions do not interfere with each other." },
            { q: "What does the D in ACID stand for?", a: "Durability — once a transaction is committed, it persists even if the system crashes." },
            { q: "Why is atomicity important in a banking system?", a: "Because a money transfer involves two steps (debit and credit). If the system fails between them, atomicity ensures the whole transaction is reversed, so money is not lost." },
            { q: "What is a database constraint?", a: "A rule enforced by the database to ensure data remains valid. For example, an age field must not contain negative numbers." },
            { q: "What problem does concurrency control solve?", a: "It prevents multiple users from simultaneously modifying the same data in ways that overwrite each other's changes." },
            { q: "What is a database view?", a: "A virtual presentation of data tailored to a specific user or role, showing only relevant fields from the underlying tables." },
            { q: "Why are multiple views useful in a hospital database?", a: "Doctors need full patient history; receptionists need only names and appointments; accountants need billing data. Views show each user only what they need." },
            { q: "What is the difference between confidentiality and integrity in a database?", a: "Confidentiality restricts who can see data; integrity ensures data cannot be incorrectly changed or corrupted." },
            { q: "What is a database transaction?", a: "A sequence of operations treated as a single unit of work that either fully completes or fully rolls back." },
            { q: "If a database lacks atomicity and a transfer fails halfway, what happens?", a: "Money could be deducted from one account but never added to the other, causing a financial error." },
            { q: "How does normalisation help reduce redundancy?", a: "Normalisation organises tables so each fact is stored in exactly one place, eliminating duplicate entries." },
            { q: "What is an access permission in a database?", a: "A setting that controls whether a specific user can read, write, update, or delete specific data." },
            { q: "What would happen without isolation in a concurrent database?", a: "One user's incomplete transaction could affect another user's read, producing incorrect or inconsistent results." },
            { q: "What makes a database different from a simple spreadsheet?", a: "A database enforces rules (ACID, constraints, access control), supports multiple simultaneous users, reduces redundancy, and allows complex queries across related data." },
            { q: "Can durability protect data if the hard drive physically breaks?", a: "Only if backups or redundant storage are in place. Durability guarantees persistence after a commit, but physical disaster requires additional disaster recovery measures." },
            { q: "Name two real-world systems that depend heavily on ACID properties.", a: "Banking systems and airline booking systems, where partial transactions (partial transfers or double-booked seats) would be catastrophic." },
            { q: "What is a subschema?", a: "Another term for a view, representing a subset of the full database schema presented to a specific user or application." },
            { q: "Why is consistency enforced at the database level rather than at the application level?", a: "Because multiple applications may interact with the same database. If only one app enforces rules, other apps bypassing it could corrupt data." },
            { q: "What is locking in a database?", a: "A mechanism that temporarily restricts access to data being modified by one transaction, so other transactions cannot read or change it simultaneously." },
            { q: "Give an example of a consistency constraint.", a: "A student's grade must be between 0 and 100. The database rejects any value outside this range." },
            { q: "What does it mean for data to be 'committed'?", a: "A transaction has been finalised and permanently saved to the database. It can no longer be rolled back automatically." },
            { q: "Why would a school need multiple views of its database?", a: "Teachers need to see class lists and grades; students need to see only their own records; admins need full access; accountants need fee payment data." },
            { q: "What is the relationship between redundancy and consistency?", a: "Redundancy increases the risk of inconsistency, because the same data stored in multiple places can diverge when one copy is updated and others are not." },
            { q: "What is a rollback?", a: "The process of undoing all operations in a failed or aborted transaction, returning the database to its state before the transaction began." },
            { q: "What is the primary goal of a database management system (DBMS)?", a: "To provide an organised, secure, efficient, and consistent way to store, retrieve, and manage data." },
            { q: "In what way is a database like a well-organised filing cabinet?", a: "Both store records in an organised way, restrict access by role, allow specific records to be retrieved quickly, and maintain the integrity of stored information." },
            { q: "What is data integrity?", a: "The accuracy and consistency of data over its entire lifecycle, ensuring it has not been altered incorrectly or unauthorised." },
            { q: "How does encryption contribute to database confidentiality?", a: "It converts data into an unreadable format so that even if unauthorised users access the storage, they cannot read the actual data without the decryption key." },
            { q: "What is the difference between physical data and logical data in a database?", a: "Physical data is how the data is stored on disk. Logical data is how the user or application perceives it, abstracting away storage details." },
            { q: "Why is concurrent access important in modern applications?", a: "Modern apps like WhatsApp, banking apps, and school portals are used by thousands of people simultaneously. Without concurrent access, users would have to wait in a queue to access the database." },
            { q: "What is a DBMS?", a: "Database Management System. Software that manages a database, providing tools to create, retrieve, update, and delete data while enforcing ACID and other rules. Examples: MySQL, PostgreSQL, Oracle." },
            { q: "What type of database problem does the ACID property of isolation prevent?", a: "Dirty reads and lost updates, where one transaction reads uncommitted changes from another or overwrites another's changes." },
            { q: "Can a database have multiple users with different levels of access? Give an example.", a: "Yes. In a university database: students can view their own grades; lecturers can enter and view grades for their courses; admins have full access." },
            { q: "What is the purpose of a database schema?", a: "It defines the structure of the database — what tables exist, what columns they have, what data types are used, and what constraints are enforced." },
            { q: "How does a database handle a failed transaction?", a: "Through rollback. All operations in the transaction are undone, returning the database to the state it was in before the transaction started." },
            { q: "What is data loss and how does durability prevent it?", a: "Data loss is when committed data disappears after a crash. Durability prevents this by writing committed transactions to permanent storage (disk) immediately." },
            { q: "What does 'data independence' mean?", a: "The ability to change the physical storage structure without affecting the logical view of data, and vice versa." },
            { q: "What is metadata in a database?", a: "Data about data. For example, a column's name, data type, and constraints are metadata stored in the database's data dictionary." },
            { q: "What is a data dictionary?", a: "A system-maintained repository within a DBMS that stores metadata about all the tables, columns, constraints, and relationships in the database." },
            { q: "Name three examples of DBMS software.", a: "MySQL, PostgreSQL, Microsoft SQL Server, Oracle Database, SQLite." },
            { q: "What is the difference between structured and unstructured data?", a: "Structured data fits neatly into tables with defined columns (e.g., a student record). Unstructured data has no predefined format (e.g., a video file or a social media post)." },
            { q: "What is a primary key?", a: "A column or set of columns that uniquely identifies each row in a table. No two rows can have the same primary key value." },
            { q: "Why must a primary key be unique?", a: "Because it is used to identify a specific row. If two rows had the same primary key, the database could not distinguish between them." },
            { q: "What is a foreign key?", a: "A column in one table that references the primary key of another table, establishing a relationship between the two." },
            { q: "What problem does a foreign key constraint prevent?", a: "It prevents orphan records, where a row references a parent record that does not exist. For example, an order referencing a non-existent customer." },
            { q: "Summarise the six fundamental objectives of a database in one sentence each.", a: "Less redundancy (store each fact once); Consistency (data must always be valid); ACID (transactions must be safe); Multiuser access (multiple users at once); Multiple views (different users see different presentations); Confidentiality/Integrity (protect data from unauthorised access or corruption)." }
          ]
        },
        {
          id: "data-models",
          title: "Data Models: ER and Relational",
          content: `
**What is a Data Model?**

A data model is a blueprint. Before a builder constructs a house, they draw a plan. Before a developer builds a database, they draw a data model. It describes what data will be stored, how pieces of data relate to each other, and what rules govern the data.

There are two major models you need to understand for this course.

---

**The Entity-Relationship (ER) Model**

The ER model is a visual, conceptual way of designing a database. It was introduced by Peter Chen in 1976. You use it before writing any SQL. It helps you think clearly about what the database is modelling.

**Entities** are things you want to store information about. A Student is an entity. A Course is an entity. A Lecturer is an entity. In an ER diagram, entities are drawn as rectangles.

**Attributes** are properties of an entity. A Student has a Name, Student ID, Date of Birth, and Email. Attributes are drawn as ovals connected to their entity.

**Relationships** describe how entities connect to each other. A Student *enrolls in* a Course. A Lecturer *teaches* a Course. Relationships are drawn as diamonds.

**Cardinality** describes how many of one entity can relate to how many of another:

- One-to-One (1:1): One person has one national ID. One national ID belongs to one person.
- One-to-Many (1:N): One lecturer teaches many courses. But each course is taught by one lecturer.
- Many-to-Many (M:N): A student can enrol in many courses. A course can have many students enrolled.

*Real-life analogy:* An ER diagram is like a family tree. It shows the people (entities), their names and birthdays (attributes), and their family connections (relationships).

---

**The Relational Model**

The relational model, introduced by Edgar Codd in 1970, is how we actually implement a database in software like MySQL. Everything is organised into tables (called relations).

A **table** has rows and columns. Each row is one record (called a tuple). Each column is one attribute (called a field or attribute). The table itself is called a relation.

For example, a Student table might look like:

| StudentID | Name        | Age | Email             |
|-----------|-------------|-----|-------------------|
| 001       | Esong Teddy | 20  | esong@huib.cm     |
| 002       | Sarah Faith | 21  | sarah@huib.cm     |

**Keys** are critical in the relational model:

- **Primary Key:** A column whose value uniquely identifies every row. StudentID above is a primary key. No two students can have the same ID.
- **Foreign Key:** A column in one table that points to the primary key of another table. In a Grades table, StudentID would be a foreign key pointing back to the Student table.
- **Candidate Key:** Any column that *could* serve as the primary key (unique and not null). You pick one candidate key to be the primary key.
- **Composite Key:** A primary key made of two or more columns combined. For example, in an Enrollment table, (StudentID + CourseID) together form a unique key because a student can enrol in a course only once.

**Relationships in the relational model** are implemented through foreign keys. The relationship between Student and Course is captured in an Enrollment table that has both StudentID and CourseID as foreign keys.

*Real-life analogy:* A relational database is like a well-organised office with filing cabinets. Each cabinet is a table. Each folder is a row. Each section of the folder (name, date, reference number) is a column. The reference number on a folder links to another cabinet.
          `,
          questions: [
            { q: "What is a data model?", a: "A blueprint that describes what data will be stored, how it relates to other data, and what rules govern it." },
            { q: "Who introduced the Entity-Relationship model and when?", a: "Peter Chen in 1976." },
            { q: "What is an entity in an ER diagram?", a: "A real-world thing or concept about which data is stored, such as Student, Course, or Employee. Drawn as a rectangle." },
            { q: "What is an attribute in an ER model?", a: "A property or characteristic of an entity. For example, Name, Age, and StudentID are attributes of the Student entity." },
            { q: "What is a relationship in an ER model?", a: "A connection or association between two entities. For example, a Student 'enrolls in' a Course." },
            { q: "What shape represents a relationship in an ER diagram?", a: "A diamond." },
            { q: "What is cardinality?", a: "The numerical description of how many instances of one entity can relate to how many instances of another. Options: 1:1, 1:N, M:N." },
            { q: "Give an example of a One-to-One relationship.", a: "One person has one passport. One passport belongs to one person." },
            { q: "Give an example of a One-to-Many relationship.", a: "One lecturer teaches many students, but each student in a given class has one lecturer." },
            { q: "Give an example of a Many-to-Many relationship.", a: "A student can enrol in many courses; a course can have many students enrolled." },
            { q: "Who introduced the relational model?", a: "Edgar Codd in 1970." },
            { q: "What is a relation in the relational model?", a: "A table with rows and columns. The formal term for what we commonly call a table." },
            { q: "What is a tuple?", a: "A single row in a relational table, representing one record." },
            { q: "What is a primary key?", a: "A column (or combination of columns) that uniquely identifies each row in a table." },
            { q: "What is a foreign key?", a: "A column in one table that references the primary key of another table, creating a link between them." },
            { q: "What is a candidate key?", a: "Any column that is unique and non-null and could theoretically serve as the primary key." },
            { q: "What is a composite key?", a: "A primary key made up of two or more columns that together uniquely identify a row." },
            { q: "Give an example of when a composite key would be used.", a: "In an Enrollment table: (StudentID, CourseID) together form the key because a student can only enrol in a specific course once." },
            { q: "What is the difference between the ER model and the relational model?", a: "The ER model is a conceptual design tool used for planning. The relational model is the actual implementation using tables, rows, and columns." },
            { q: "What does NULL mean in a relational table?", a: "A missing or unknown value. It is not zero or an empty string; it means the value is absent." },
            { q: "What is a schema in the relational model?", a: "The formal definition of a table, including its name, column names, data types, and constraints." },
            { q: "What is a domain in the relational model?", a: "The set of valid values for a column. For example, the domain of an Age column might be integers between 0 and 150." },
            { q: "What problem does a foreign key constraint prevent?", a: "Referential integrity violations — rows that reference parent records that do not exist." },
            { q: "Can a table have more than one candidate key?", a: "Yes. A table might have multiple columns that could uniquely identify a row, but only one is chosen as the primary key." },
            { q: "What is an ER diagram used for?", a: "To visually plan and communicate the structure of a database before building it, identifying entities, attributes, and relationships." },
            { q: "What is referential integrity?", a: "The rule that a foreign key value must either match an existing primary key value in the referenced table, or be NULL." },
            { q: "How is a Many-to-Many relationship implemented in the relational model?", a: "Through a junction (or bridge) table that has foreign keys referencing both entities' primary keys." },
            { q: "What is a junction table?", a: "A table created to resolve a Many-to-Many relationship. For example, an Enrollment table with StudentID and CourseID as foreign keys." },
            { q: "What is an entity instance?", a: "A specific example of an entity. 'Esong Teddy' is an instance of the Student entity." },
            { q: "What does it mean for an attribute to be 'multi-valued'?", a: "It can hold more than one value. For example, a student might have multiple phone numbers." },
            { q: "What is a derived attribute?", a: "An attribute whose value can be calculated from other attributes. For example, Age can be derived from Date of Birth." },
            { q: "In an ER diagram, how are multi-valued attributes typically shown?", a: "With a double oval." },
            { q: "In an ER diagram, how are derived attributes typically shown?", a: "With a dashed oval." },
            { q: "What is a weak entity?", a: "An entity that cannot be uniquely identified by its own attributes alone and depends on another entity for its identity." },
            { q: "Give an example of a weak entity.", a: "An OrderItem depends on an Order. It cannot exist without a parent Order and is identified by (OrderID + ItemNumber)." },
            { q: "What is total participation in an ER model?", a: "When every instance of an entity must participate in a relationship. For example, every student must be enrolled in at least one course." },
            { q: "What is partial participation in an ER model?", a: "When some instances of an entity may not participate in a relationship. For example, a lecturer may not currently be assigned to any course." },
            { q: "What is the difference between a logical data model and a physical data model?", a: "A logical model describes the structure of data independently of any technology. A physical model describes how it is actually stored in a specific DBMS." },
            { q: "What is a relational database?", a: "A database that implements the relational model, storing data in tables and using SQL to query it." },
            { q: "What does SQL stand for?", a: "Structured Query Language. The standard language used to interact with relational databases." },
            { q: "What is the purpose of a data model in software development?", a: "To serve as a communication tool between developers, analysts, and stakeholders, ensuring everyone agrees on the data structure before development begins." },
            { q: "How does a foreign key link two tables?", a: "The foreign key column in the child table contains values that match the primary key values in the parent table, creating a navigable link." },
            { q: "What is an associative entity?", a: "An entity created from a Many-to-Many relationship, usually containing additional attributes about the relationship itself. For example, an Enrollment entity might store the enrolment date." },
            { q: "What is a superkey?", a: "Any combination of attributes that uniquely identifies a row, including combinations larger than necessary. A candidate key is a minimal superkey." },
            { q: "Why is it important to choose the right primary key?", a: "Because the primary key is used for indexing, joining tables, and ensuring uniqueness. A poor choice (like a person's name) can lead to duplicates or instability." },
            { q: "What is the role of the ER model in the database design process?", a: "It is the first step: understanding and modelling the real-world problem before any implementation begins." },
            { q: "Name three real-world databases and identify their main entities.", a: "University DB: Student, Course, Lecturer. Hospital DB: Patient, Doctor, Appointment. E-commerce DB: Customer, Product, Order." },
            { q: "What is a self-referencing (recursive) relationship?", a: "A relationship between instances of the same entity. For example, an Employee who manages other Employees." },
            { q: "How is a 1:N relationship represented in the relational model?", a: "The primary key of the 'one' side is placed as a foreign key in the table on the 'many' side." },
            { q: "What is the main weakness of the ER model?", a: "It is a conceptual tool and cannot be directly executed. It must be translated into a relational (or other) model before a database can be built." }
          ]
        },
        {
          id: "normalization",
          title: "Normalisation (1NF, 2NF, 3NF)",
          content: `
**What is Normalisation?**

Normalisation is the process of organising a database to reduce redundancy and improve data integrity. It was developed by Edgar Codd alongside the relational model. Think of it as cleaning up a messy table by breaking it into well-structured smaller tables.

There are several levels of normalisation, called Normal Forms. Each level has specific rules, and each builds on the previous one. For this course, we cover the first three.

---

**Problems that Normalisation Solves**

Before normalisation, you might have a table like this:

| OrderID | CustomerName | CustomerCity | ProductName | Quantity | Price |
|---------|--------------|--------------|-------------|----------|-------|
| 1001    | Esong Teddy  | Mutengene    | Laptop      | 1        | 350000|
| 1001    | Esong Teddy  | Mutengene    | Mouse       | 2        | 5000  |
| 1002    | Sarah Faith  | Buea         | Keyboard    | 1        | 15000 |

Three problems exist here:

**Insertion anomaly:** You cannot add a new customer to the database unless they place an order.

**Deletion anomaly:** If Sarah Faith's order is deleted, her information disappears from the database entirely.

**Update anomaly:** If Esong Teddy moves cities, you must update every row that mentions him. Miss one, and you have inconsistent data.

Normalisation removes these anomalies.

---

**First Normal Form (1NF)**

A table is in 1NF if:
1. Every column contains atomic (indivisible) values — no lists or sets in a single cell.
2. Each column contains values of a single type.
3. Each row is unique (there is a primary key).

**Violation example:** A student record where the "Courses" column contains "Maths, Physics, Chemistry" — that is not atomic. Each course should be a separate row or in a separate table.

**Fixed:** Create a row for each student-course pair:

| StudentID | Name        | Course    |
|-----------|-------------|-----------|
| 001       | Esong Teddy | Maths     |
| 001       | Esong Teddy | Physics   |
| 001       | Esong Teddy | Chemistry |

*Real-life analogy:* 1NF is like a proper form where every box can only hold one answer. You do not write "Buea / Mutengene" in the city field. You pick one.

---

**Second Normal Form (2NF)**

A table is in 2NF if:
1. It is already in 1NF.
2. Every non-key attribute is fully dependent on the entire primary key — not just part of it.

This only applies when the primary key is composite (made of multiple columns).

**Violation example:** In a table with composite key (StudentID, CourseID):

| StudentID | CourseID | StudentName | CourseName | Grade |
|-----------|----------|-------------|------------|-------|
| 001       | C01      | Esong Teddy | Databases  | 85    |

StudentName depends only on StudentID, not on the full (StudentID, CourseID) key. CourseName depends only on CourseID. This is a partial dependency, which violates 2NF.

**Fixed:** Split into three tables:
- Student(StudentID, StudentName)
- Course(CourseID, CourseName)
- Enrollment(StudentID, CourseID, Grade)

*Real-life analogy:* Imagine a receipt that lists both the customer's home address and the product warranty period. The address belongs to the customer; the warranty belongs to the product. They should not be on the same line.

---

**Third Normal Form (3NF)**

A table is in 3NF if:
1. It is already in 2NF.
2. Every non-key attribute is directly dependent on the primary key — not on another non-key attribute.

A situation where a non-key attribute depends on another non-key attribute is called a transitive dependency.

**Violation example:**

| StudentID | Name        | DepartmentID | DepartmentName |
|-----------|-------------|--------------|----------------|
| 001       | Esong Teddy | D01          | Software Eng.  |

DepartmentName depends on DepartmentID, not directly on StudentID. This is a transitive dependency (StudentID → DepartmentID → DepartmentName).

**Fixed:** Split into:
- Student(StudentID, Name, DepartmentID)
- Department(DepartmentID, DepartmentName)

*Real-life analogy:* If you know a student's ID, you find their department. If you know their department, you find the department's full name. That chain means the department name does not directly depend on the student. It should be in its own table.

---

**Why Normalisation Matters**

Normalisation prevents data anomalies, reduces storage waste, and makes databases easier to maintain and extend. Most professional databases aim for at least 3NF.
          `,
          questions: [
            { q: "What is normalisation?", a: "The process of organising database tables to reduce redundancy and eliminate data anomalies." },
            { q: "What is an insertion anomaly?", a: "When you cannot add data to the database without also adding unrelated data. For example, not being able to add a customer without an order." },
            { q: "What is a deletion anomaly?", a: "When deleting a row accidentally removes other important data. For example, deleting the only order from a customer also removes the customer's details." },
            { q: "What is an update anomaly?", a: "When updating a value requires changing it in multiple rows, and missing one creates inconsistent data." },
            { q: "What does 1NF require?", a: "All column values must be atomic (single, indivisible), each column must hold one type of data, and each row must be unique." },
            { q: "What does 'atomic value' mean?", a: "A value that cannot be broken down further within that field. For example, a single name or a single phone number, not a list." },
            { q: "Give an example of a 1NF violation.", a: "A 'Phone Numbers' column containing '677001122, 699334455' violates 1NF because it contains multiple values." },
            { q: "What is the fix for a 1NF violation involving multiple values in one cell?", a: "Create a separate row or separate table for each value, so each cell holds only one value." },
            { q: "What does 2NF require in addition to 1NF?", a: "Every non-key attribute must be fully functionally dependent on the entire primary key, not just part of it." },
            { q: "What is a partial dependency?", a: "When a non-key attribute depends on only part of a composite primary key, not the full key." },
            { q: "When can partial dependencies occur?", a: "Only in tables with a composite primary key (a key made up of two or more columns)." },
            { q: "Give an example of a partial dependency.", a: "In a table keyed on (StudentID, CourseID), if StudentName only depends on StudentID, that is a partial dependency." },
            { q: "How do you fix a 2NF violation?", a: "Move the partially dependent attribute to a separate table with the relevant part of the key as the primary key." },
            { q: "What does 3NF require in addition to 2NF?", a: "No non-key attribute should depend on another non-key attribute. There must be no transitive dependencies." },
            { q: "What is a transitive dependency?", a: "When a non-key column depends on another non-key column rather than directly on the primary key. A → B → C, where A is the key." },
            { q: "Give an example of a transitive dependency.", a: "StudentID → DepartmentID → DepartmentName. DepartmentName depends on DepartmentID, not directly on StudentID." },
            { q: "How do you fix a 3NF violation?", a: "Move the transitively dependent column and its determinant into a new table." },
            { q: "What is a functional dependency?", a: "When the value of one column determines the value of another. A → B means knowing A tells you B." },
            { q: "Is a table with a single-column primary key automatically in 2NF?", a: "Yes, because partial dependencies can only occur with composite keys. A single-column key cannot have a 'part'." },
            { q: "What does BCNF stand for?", a: "Boyce-Codd Normal Form, a stricter version of 3NF where every determinant must be a candidate key." },
            { q: "Why do we normalise to at least 3NF in practice?", a: "Because 3NF eliminates the most common anomalies (insertion, deletion, update) that occur in real-world databases." },
            { q: "What is denormalisation?", a: "Intentionally introducing redundancy back into a database to improve read performance, at the cost of some update complexity." },
            { q: "Can a table be in 1NF but not 2NF?", a: "Yes. If it has a composite key and a non-key attribute depends on only one part of that key, it violates 2NF while still satisfying 1NF." },
            { q: "Can a table be in 2NF but not 3NF?", a: "Yes. If it has no partial dependencies but does have a transitive dependency, it is in 2NF but not 3NF." },
            { q: "What is the purpose of splitting tables during normalisation?", a: "To isolate facts into their natural, independent units — each table describes one thing, reducing redundancy and anomalies." },
            { q: "What happens to foreign keys during normalisation?", a: "When a table is split, the original table retains a foreign key reference to the newly created table, preserving the relationship." },
            { q: "Normalise this: Student(StudentID, Name, Course1, Course2, Course3)", a: "This violates 1NF (repeating columns for courses). Fix: Student(StudentID, Name) and Enrollment(StudentID, CourseID). Course1/2/3 columns become rows." },
            { q: "What is the first step in normalising a database?", a: "Check for 1NF violations: ensure all values are atomic and each row is unique." },
            { q: "What is a determinant?", a: "An attribute that determines the value of another attribute. In A → B, A is the determinant." },
            { q: "What does it mean for an attribute to be 'fully functionally dependent'?", a: "Its value is determined by the entire primary key, not by a subset of the key." },
            { q: "After normalising to 3NF, are anomalies completely impossible?", a: "Most common anomalies are eliminated. However, BCNF handles edge cases in 3NF that can still produce anomalies." },
            { q: "What is a repeating group and why does it violate 1NF?", a: "A set of related attributes that repeat within a row. For example, (Course1, Course2, Course3). It violates 1NF because it is not atomic." },
            { q: "What is a natural key?", a: "A key derived from real-world data, like a passport number or employee national ID." },
            { q: "What is a surrogate key?", a: "An artificial key generated by the system (like an auto-incremented integer ID) with no real-world meaning." },
            { q: "Why are surrogate keys often preferred for primary keys?", a: "They are stable (do not change when real-world data changes), unique, and simple." },
            { q: "What is lossless decomposition?", a: "When a table is split during normalisation and can be perfectly rejoined (using natural joins) to reconstruct the original table without losing data." },
            { q: "What is a dependency-preserving decomposition?", a: "When splitting a table during normalisation preserves all the original functional dependencies in the resulting tables." },
            { q: "How many tables might result from fully normalising a complex unnormalised table?", a: "It depends on the dependencies, but a single large unnormalised table can break into 5–10 or more tables." },
            { q: "What is the relationship between normalisation and foreign keys?", a: "As you split tables to remove redundancy, foreign keys are used to maintain the relationships between the newly created tables." },
            { q: "What is an unnormalised form (UNF)?", a: "A table that violates 1NF, typically containing repeating groups or non-atomic values." },
            { q: "If a column can be calculated from other columns in the same row, should it be stored?", a: "Generally no, to avoid redundancy. It can be stored as a derived attribute only if performance requires it." },
            { q: "What is the minimal set of functional dependencies?", a: "A canonical (reduced) set of functional dependencies with no redundancy, where each dependency is necessary and its left side is minimal." },
            { q: "What does 'closure of a set of attributes' mean?", a: "All the attributes that can be functionally determined from a given set of attributes using the known functional dependencies." },
            { q: "Give an example of normalising a real-world scenario.", a: "A school stores: StudentID, Name, SubjectCode, SubjectName, TeacherID, TeacherName, Grade. Normalised: Student(StudentID, Name), Subject(SubjectCode, SubjectName), Teacher(TeacherID, TeacherName), Enrollment(StudentID, SubjectCode, TeacherID, Grade)." },
            { q: "What is the main trade-off of normalisation?", a: "Queries on normalised databases require more JOIN operations to combine data from multiple tables, which can be slower. Denormalisation trades redundancy for performance." },
            { q: "What tool can help identify functional dependencies during normalisation?", a: "A functional dependency diagram, which visually maps which columns determine which other columns." },
            { q: "What happens if you over-normalise?", a: "You get too many small tables, and simple queries require many JOINs, reducing performance and complexity of queries." },
            { q: "What is 4NF?", a: "Fourth Normal Form, which eliminates multi-valued dependencies — when one attribute determines a set of independent values for another attribute." },
            { q: "Is normalisation only for relational databases?", a: "Normalisation theory was developed for relational databases. NoSQL databases (MongoDB, Cassandra) often intentionally denormalise for performance." },
            { q: "Summarise the three normal forms in one sentence each.", a: "1NF: No repeating groups or non-atomic values. 2NF: No partial dependencies on a composite key. 3NF: No transitive dependencies between non-key columns." }
          ]
        },
        {
          id: "relational-algebra",
          title: "Relational Algebra and Calculus",
          content: `
**What is Relational Algebra?**

Relational algebra is the mathematical foundation behind SQL. It is a formal language for querying relational databases using a set of operations. When you write a SQL query, the DBMS converts it internally into relational algebra operations to process it.

Think of relational algebra like arithmetic for tables. Just as arithmetic has operations like add, subtract, and multiply for numbers, relational algebra has operations like select, project, and join for tables.

---

**The Core Operations**

**1. Selection (σ) — "Filter rows"**

The selection operation picks rows from a table that satisfy a condition.

Notation: σ_condition(Table)

Example: σ_Age > 18(Student) means "give me all rows from the Student table where Age is greater than 18."

*SQL equivalent:* SELECT * FROM Student WHERE Age > 18;

---

**2. Projection (π) — "Choose columns"**

The projection operation picks specific columns from a table, removing all others.

Notation: π_columns(Table)

Example: π_Name, Email(Student) means "give me only the Name and Email columns from the Student table."

*SQL equivalent:* SELECT Name, Email FROM Student;

---

**3. Union (∪) — "Combine all rows"**

The union operation combines all rows from two tables (which must have the same structure). Duplicate rows are removed.

Example: Student_2024 ∪ Student_2025 gives all students from both years without repeating students who appear in both.

*SQL equivalent:* SELECT * FROM Student_2024 UNION SELECT * FROM Student_2025;

---

**4. Intersection (∩) — "Common rows"**

The intersection operation returns only rows that appear in both tables.

Example: Student_Science ∩ Student_Athletics gives students who are in both the Science club and the Athletics team.

*SQL equivalent:* SELECT * FROM Student_Science INTERSECT SELECT * FROM Student_Athletics;

---

**5. Difference (−) — "Rows in one but not the other"**

The difference operation returns rows in the first table that are not in the second.

Example: AllStudents − SuspendedStudents gives students who are not suspended.

*SQL equivalent:* SELECT * FROM AllStudents EXCEPT SELECT * FROM SuspendedStudents;

---

**6. Cartesian Product (×) — "All combinations"**

The Cartesian product combines every row in the first table with every row in the second. If Table A has 3 rows and Table B has 4 rows, the result has 12 rows.

This is rarely used directly but is the basis of JOIN operations.

*SQL equivalent:* SELECT * FROM TableA, TableB;

---

**7. Join (⋈) — "Combine related rows"**

A join combines two tables based on a related column. It is the most important operation in practice.

Types of joins:

- **Natural Join:** Automatically joins on columns with the same name. Duplicate columns are removed.
- **Theta Join:** Joins on any condition (not just equality).
- **Equi-Join:** A theta join using only equality conditions.
- **Inner Join:** Returns only rows where there is a match in both tables.
- **Left Outer Join:** Returns all rows from the left table, with NULLs for non-matching rows from the right.
- **Right Outer Join:** Returns all rows from the right table, with NULLs for non-matching rows from the left.
- **Full Outer Join:** Returns all rows from both tables, with NULLs where there is no match.

*Real-life analogy:* A join is like merging two lists. You have a list of students (with StudentID and Name) and a list of grades (with StudentID and Grade). Joining on StudentID produces a combined list showing each student's name alongside their grade.

---

**Relational Calculus**

Relational calculus is another formal language for queries, but instead of describing *how* to get the data (as algebra does), it describes *what* you want. It is declarative.

There are two types:

**Tuple Relational Calculus (TRC):** Expresses a query in terms of tuples (rows). You describe what conditions a tuple must satisfy to be in the result.

Example: {t | t ∈ Student ∧ t.Age > 18} means "all tuples t from Student where Age > 18."

**Domain Relational Calculus (DRC):** Expresses a query in terms of domain variables (column values) rather than whole tuples.

SQL is based on relational calculus, which is why SQL is declarative — you say what you want, not how to get it. The DBMS figures out the how using relational algebra internally.

*Key difference:* Algebra = procedural (step-by-step instructions). Calculus = declarative (describe the result you want).
          `,
          questions: [
            { q: "What is relational algebra?", a: "A formal mathematical language for querying relational databases using a set of operations on tables." },
            { q: "What does the selection operation (σ) do?", a: "It filters rows from a table based on a condition, returning only rows that satisfy that condition." },
            { q: "Write the relational algebra notation for 'all employees with salary > 100000'.", a: "σ_Salary > 100000(Employee)" },
            { q: "What does the projection operation (π) do?", a: "It selects specific columns from a table, returning a table with only those columns." },
            { q: "What is the SQL equivalent of projection?", a: "SELECT column1, column2 FROM table;" },
            { q: "What does the union operation (∪) do?", a: "It combines all rows from two compatible tables, removing duplicates." },
            { q: "What condition must be met for union to work?", a: "Both tables must have the same number of columns with compatible data types (union compatibility)." },
            { q: "What does the intersection operation (∩) return?", a: "Only the rows that appear in both tables." },
            { q: "What does the difference operation (−) return?", a: "Rows in the first table that do not appear in the second table." },
            { q: "Give a practical example of the difference operation.", a: "AllCustomers − CustomersWithOrders gives customers who have not yet placed any orders." },
            { q: "What is the Cartesian product (×)?", a: "An operation that combines every row from the first table with every row from the second, producing all possible combinations." },
            { q: "If Table A has 5 rows and Table B has 3 rows, how many rows does A × B produce?", a: "15 rows (5 × 3)." },
            { q: "What is a natural join?", a: "A join that automatically combines tables on columns with the same name, removing duplicate columns from the result." },
            { q: "What is the difference between an equi-join and a natural join?", a: "An equi-join uses an explicit equality condition and keeps both join columns; a natural join automatically uses same-named columns and removes duplicates." },
            { q: "What is an inner join?", a: "A join that returns only rows with matching values in both tables. Non-matching rows are excluded." },
            { q: "What is a left outer join?", a: "Returns all rows from the left table and matched rows from the right. Unmatched left rows have NULLs for right columns." },
            { q: "What is a right outer join?", a: "Returns all rows from the right table and matched rows from the left. Unmatched right rows have NULLs for left columns." },
            { q: "What is a full outer join?", a: "Returns all rows from both tables, with NULLs where there is no match on either side." },
            { q: "What is relational calculus?", a: "A declarative formal query language that describes what data is wanted, not how to retrieve it." },
            { q: "What is the difference between relational algebra and relational calculus?", a: "Algebra is procedural (describes operations step by step); calculus is declarative (describes the desired result)." },
            { q: "What is Tuple Relational Calculus (TRC)?", a: "A form of relational calculus where queries are expressed as conditions on entire tuples (rows)." },
            { q: "What is Domain Relational Calculus (DRC)?", a: "A form of relational calculus where queries are expressed in terms of individual domain variables (column values)." },
            { q: "Which formal system is SQL most closely based on?", a: "Relational calculus, because SQL is declarative — you specify what you want, not how to get it." },
            { q: "What does the DBMS do with a SQL query internally?", a: "It converts the declarative SQL into relational algebra operations to execute the query." },
            { q: "What is a theta join?", a: "A join that uses any comparison condition (>, <, ≠, =) to combine rows from two tables." },
            { q: "What is query optimisation?", a: "The process by which a DBMS reorders and rewrites relational algebra operations to execute a query as efficiently as possible." },
            { q: "Why is the Cartesian product rarely used directly?", a: "It produces an extremely large result (all combinations of rows) that is usually meaningless. JOIN with a condition is almost always used instead." },
            { q: "Write the relational algebra for 'names and emails of students over 20'.", a: "π_Name, Email(σ_Age > 20(Student))" },
            { q: "What is a safe expression in relational calculus?", a: "A query that is guaranteed to produce a finite result, avoiding queries that would require examining infinitely many tuples." },
            { q: "What does 'union compatible' mean?", a: "Two tables are union compatible if they have the same number of columns and each corresponding pair of columns has a compatible data type." },
            { q: "What is a rename operation (ρ) in relational algebra?", a: "An operation that gives a table or its columns a new name, useful for self-joins or disambiguating column names." },
            { q: "Give an example of when a rename is needed.", a: "In a self-join where you join the Employee table to itself to find employees and their managers. You rename one copy as 'Manager' to distinguish it." },
            { q: "What is the result of projecting a table on all its columns?", a: "The entire table (no columns are removed), though duplicate rows are removed since projection returns a set." },
            { q: "What is the result of selecting with a condition that no rows satisfy?", a: "An empty table (empty relation)." },
            { q: "Can operations in relational algebra be chained?", a: "Yes. Operations can be nested. For example, π_Name(σ_Age > 18(Student)) first filters rows, then selects columns." },
            { q: "What is a semi-join?", a: "A join that returns rows from the left table for which there is at least one matching row in the right table, but includes only the left table's columns." },
            { q: "What is an anti-join?", a: "Returns rows from the left table for which there is no matching row in the right table. The opposite of a semi-join." },
            { q: "What is a division operation in relational algebra?", a: "Used to find rows in one table that are related to all rows in another. For example: find students who are enrolled in ALL available courses." },
            { q: "What is the SQL equivalent of a natural join?", a: "SELECT * FROM TableA NATURAL JOIN TableB; or a JOIN with a USING clause." },
            { q: "What does it mean for a query language to be 'relationally complete'?", a: "It can express any query that relational algebra can express. SQL is relationally complete." },
            { q: "What is the key difference in thinking between algebra and calculus?", a: "Algebra tells you the steps: 'First select, then project, then join.' Calculus tells you the goal: 'Give me all students older than 18 who study Databases.'" },
            { q: "What is an extended relational algebra?", a: "Extensions beyond the basic operations that include aggregation (SUM, COUNT, AVG), sorting, and outer join operations for practical SQL support." },
            { q: "How does selection commute with join?", a: "A selection on a joined table can often be pushed down to filter one of the tables before the join, reducing the number of rows that need joining — a key query optimisation." },
            { q: "What is the role of relational algebra in a database course?", a: "It provides the theoretical foundation for understanding how queries work, how databases optimise them, and how SQL maps to formal operations." },
            { q: "What is the symbol for selection in relational algebra?", a: "σ (sigma)" },
            { q: "What is the symbol for projection in relational algebra?", a: "π (pi)" },
            { q: "What is the symbol for join in relational algebra?", a: "⋈ (bowtie symbol)" },
            { q: "What is the symbol for rename in relational algebra?", a: "ρ (rho)" },
            { q: "Why do we study relational algebra even though we just use SQL?", a: "Because it explains what SQL is actually doing underneath. Understanding algebra helps you write better, more efficient SQL queries." },
            { q: "What is the output type of every relational algebra operation?", a: "A relation (table). Every operation takes one or more tables as input and produces a table as output." }
          ]
        }
      ]
    },
    {
      id: "mysql",
      title: "Practical MySQL",
      icon: "💻",
      subtopics: [
        {
          id: "mysql-basics",
          title: "MySQL: Getting Started",
          content: `
**What is MySQL?**

MySQL is a Relational Database Management System (RDBMS). It stores your data in tables, and you communicate with it using SQL (Structured Query Language). MySQL is free, open-source, and used by companies like Facebook, YouTube, and Twitter.

Think of MySQL as the office manager of a large filing room. You tell it what you want ("find all students with a GPA above 3.0") and it finds, organises, or stores the data for you.

---

**SQL Command Categories**

SQL commands are grouped into four categories:

**DDL (Data Definition Language):** Commands that define or change the structure of the database.
- CREATE: Create a database or table.
- ALTER: Modify an existing table.
- DROP: Delete a table or database.
- TRUNCATE: Remove all rows from a table (keeps structure).

**DML (Data Manipulation Language):** Commands that work with the data inside tables.
- INSERT: Add new rows.
- SELECT: Read/retrieve data.
- UPDATE: Modify existing rows.
- DELETE: Remove rows.

**DCL (Data Control Language):** Commands that control access.
- GRANT: Give a user permission.
- REVOKE: Remove a user's permission.

**TCL (Transaction Control Language):** Commands that manage transactions.
- COMMIT: Save a transaction permanently.
- ROLLBACK: Undo a transaction.
- SAVEPOINT: Set a point within a transaction to roll back to.

---

**Creating a Database and Tables**

\`\`\`sql
-- Create a new database
CREATE DATABASE huib_db;

-- Use it
USE huib_db;

-- Create a Student table
CREATE TABLE Student (
    StudentID INT PRIMARY KEY AUTO_INCREMENT,
    Name VARCHAR(100) NOT NULL,
    Age INT CHECK (Age > 0 AND Age < 120),
    Email VARCHAR(150) UNIQUE,
    DepartmentID INT
);
\`\`\`

**Data types you will use most:**
- INT: Whole numbers
- VARCHAR(n): Text up to n characters
- TEXT: Long text
- DATE: A date (YYYY-MM-DD)
- FLOAT/DECIMAL: Numbers with decimals
- BOOLEAN: True or False (stored as 1/0)

---

**Inserting Data**

\`\`\`sql
INSERT INTO Student (Name, Age, Email, DepartmentID)
VALUES ('Esong Teddy', 20, 'esong@huib.cm', 1);

INSERT INTO Student (Name, Age, Email, DepartmentID)
VALUES ('Sarah Faith', 21, 'sarah@huib.cm', 2);
\`\`\`

---

**Querying Data**

\`\`\`sql
-- All students
SELECT * FROM Student;

-- Specific columns
SELECT Name, Email FROM Student;

-- With a condition
SELECT * FROM Student WHERE Age > 20;

-- Sorted results
SELECT * FROM Student ORDER BY Name ASC;

-- Limit results
SELECT * FROM Student LIMIT 10;

-- Count rows
SELECT COUNT(*) FROM Student;

-- Average age
SELECT AVG(Age) FROM Student;
\`\`\`

---

**Updating and Deleting**

\`\`\`sql
-- Update a specific row
UPDATE Student SET Age = 21 WHERE StudentID = 1;

-- Delete a specific row
DELETE FROM Student WHERE StudentID = 2;
\`\`\`

Always use WHERE with UPDATE and DELETE. Without it, you affect every row in the table.

---

**Joins in MySQL**

\`\`\`sql
-- Inner join: students with their department names
SELECT Student.Name, Department.DeptName
FROM Student
INNER JOIN Department ON Student.DepartmentID = Department.DeptID;

-- Left join: all students, even those with no department
SELECT Student.Name, Department.DeptName
FROM Student
LEFT JOIN Department ON Student.DepartmentID = Department.DeptID;
\`\`\`

---

**Aggregate Functions and GROUP BY**

\`\`\`sql
-- Count students per department
SELECT DepartmentID, COUNT(*) AS StudentCount
FROM Student
GROUP BY DepartmentID;

-- Average age per department, only for depts with more than 5 students
SELECT DepartmentID, AVG(Age)
FROM Student
GROUP BY DepartmentID
HAVING COUNT(*) > 5;
\`\`\`

WHERE filters individual rows. HAVING filters groups after GROUP BY.
          `,
          questions: [
            { q: "What is MySQL?", a: "A free, open-source Relational Database Management System that stores data in tables and uses SQL for querying." },
            { q: "What does DDL stand for?", a: "Data Definition Language — commands that define or change the structure of a database (CREATE, ALTER, DROP)." },
            { q: "What does DML stand for?", a: "Data Manipulation Language — commands that work with data inside tables (INSERT, SELECT, UPDATE, DELETE)." },
            { q: "What does the CREATE TABLE command do?", a: "It creates a new table in the database with specified columns, data types, and constraints." },
            { q: "What does AUTO_INCREMENT do?", a: "Automatically assigns the next integer value to a column when a new row is inserted, commonly used for primary keys." },
            { q: "What is the difference between VARCHAR and TEXT?", a: "VARCHAR(n) stores text up to n characters and is used for short strings. TEXT stores long strings without a length limit." },
            { q: "What does NOT NULL mean?", a: "The column must always have a value. NULL (empty) is not allowed." },
            { q: "What does UNIQUE mean as a constraint?", a: "No two rows in the table can have the same value in that column." },
            { q: "Write a SQL command to create a Courses table with CourseID, CourseName, and Credits.", a: "CREATE TABLE Courses (CourseID INT PRIMARY KEY AUTO_INCREMENT, CourseName VARCHAR(100) NOT NULL, Credits INT);" },
            { q: "Write a SQL command to insert a row into the Courses table.", a: "INSERT INTO Courses (CourseName, Credits) VALUES ('Databases', 3);" },
            { q: "Write a SELECT to get all rows from a table called Employee.", a: "SELECT * FROM Employee;" },
            { q: "Write a SELECT to get only the Name and Salary columns from Employee.", a: "SELECT Name, Salary FROM Employee;" },
            { q: "Write a SELECT to get all employees with salary above 50000.", a: "SELECT * FROM Employee WHERE Salary > 50000;" },
            { q: "Write a SELECT to sort employees by salary in descending order.", a: "SELECT * FROM Employee ORDER BY Salary DESC;" },
            { q: "What is the difference between WHERE and HAVING?", a: "WHERE filters individual rows before grouping. HAVING filters groups after GROUP BY has been applied." },
            { q: "Write a query to count the number of students in each department.", a: "SELECT DepartmentID, COUNT(*) AS Total FROM Student GROUP BY DepartmentID;" },
            { q: "What is the risk of using UPDATE without a WHERE clause?", a: "Every row in the table will be updated, potentially overwriting all data." },
            { q: "Write a query to update the email of the student with StudentID 5.", a: "UPDATE Student SET Email = 'newemail@huib.cm' WHERE StudentID = 5;" },
            { q: "Write a query to delete all students aged below 16.", a: "DELETE FROM Student WHERE Age < 16;" },
            { q: "What is the difference between DELETE and TRUNCATE?", a: "DELETE removes specific rows (can use WHERE) and is logged. TRUNCATE removes all rows at once without logging, is faster, but cannot be rolled back." },
            { q: "What does DROP TABLE do?", a: "It permanently deletes the entire table, including its structure and all data." },
            { q: "What is an INNER JOIN?", a: "Returns only rows where there is a matching value in both joined tables." },
            { q: "What is a LEFT JOIN?", a: "Returns all rows from the left table and matched rows from the right. Non-matching left rows appear with NULLs for right columns." },
            { q: "Write a query joining Student and Department tables to show each student's name and department name.", a: "SELECT Student.Name, Department.DeptName FROM Student INNER JOIN Department ON Student.DepartmentID = Department.DeptID;" },
            { q: "What does COUNT(*) do?", a: "Counts the total number of rows returned by the query." },
            { q: "What does AVG() do?", a: "Calculates the average value of a numeric column." },
            { q: "What does SUM() do?", a: "Calculates the total sum of a numeric column's values." },
            { q: "What does MAX() do?", a: "Returns the highest value in a column." },
            { q: "What does MIN() do?", a: "Returns the lowest value in a column." },
            { q: "What is a subquery?", a: "A query nested inside another query. The inner query runs first and its result is used by the outer query." },
            { q: "Write a subquery to find students whose age is above the average age.", a: "SELECT * FROM Student WHERE Age > (SELECT AVG(Age) FROM Student);" },
            { q: "What is an alias in SQL?", a: "A temporary name given to a column or table using AS. For example: SELECT COUNT(*) AS TotalStudents." },
            { q: "What is the LIKE operator used for?", a: "Pattern matching in text. % matches any number of characters; _ matches exactly one. Example: WHERE Name LIKE 'E%' matches names starting with E." },
            { q: "What is the IN operator?", a: "A shorthand for multiple OR conditions. Example: WHERE DepartmentID IN (1, 2, 3) is equivalent to DepartmentID = 1 OR DepartmentID = 2 OR DepartmentID = 3." },
            { q: "What is the BETWEEN operator?", a: "Filters rows within an inclusive range. WHERE Age BETWEEN 18 AND 25 returns rows where Age is 18, 19, 20, 21, 22, 23, 24, or 25." },
            { q: "What does COMMIT do in SQL?", a: "Permanently saves all changes made in the current transaction to the database." },
            { q: "What does ROLLBACK do in SQL?", a: "Undoes all changes made since the last COMMIT or SAVEPOINT, reverting the database to its previous state." },
            { q: "What is GRANT used for?", a: "It gives a specific user permission to perform certain operations on a database or table." },
            { q: "What is REVOKE used for?", a: "It removes permissions previously granted to a user." },
            { q: "What is a view in MySQL?", a: "A virtual table defined by a SELECT query. It does not store data itself but presents a saved query as if it were a table." },
            { q: "Write the SQL to create a view of all adult students.", a: "CREATE VIEW AdultStudents AS SELECT * FROM Student WHERE Age >= 18;" },
            { q: "What is an index in MySQL?", a: "A data structure that speeds up retrieval of rows by creating a sorted reference to a column, similar to a book index." },
            { q: "What is the PRIMARY KEY constraint?", a: "Ensures each row has a unique, non-null identifier. Only one primary key per table is allowed." },
            { q: "What is a FOREIGN KEY constraint?", a: "Enforces referential integrity by ensuring a column's values match existing values in another table's primary key." },
            { q: "What is the CHECK constraint?", a: "A rule that limits the values that can be stored in a column. Example: CHECK (Age > 0)." },
            { q: "What is the DEFAULT constraint?", a: "Sets a default value for a column when no value is provided during INSERT. Example: DEFAULT 'Active'." },
            { q: "What is the purpose of the USE command?", a: "It selects which database to work with for subsequent SQL commands." },
            { q: "What is the difference between an inner join and a full outer join?", a: "An inner join returns only matching rows. A full outer join returns all rows from both tables, with NULLs where there is no match." },
            { q: "What does DISTINCT do in a SELECT query?", a: "Removes duplicate rows from the result set, returning only unique values." },
            { q: "Write a query to find the top 5 highest-paid employees.", a: "SELECT * FROM Employee ORDER BY Salary DESC LIMIT 5;" }
          ]
        }
      ]
    },
    {
      id: "merise",
      title: "MERISE Methodology",
      icon: "🏗️",
      subtopics: [
        {
          id: "merise-overview",
          title: "Introduction to MERISE",
          content: `
**What is MERISE?**

MERISE (Méthode d'Etude et de Réalisation Informatique pour les Systèmes d'Entreprise) is a French software and database design methodology developed in the 1970s and widely used in French-speaking countries, including Cameroon. It provides a structured, step-by-step process for analysing, designing, and implementing an information system.

MERISE separates two dimensions of analysis:

1. **The Data Dimension:** What information does the system store?
2. **The Processing Dimension:** What does the system do with that information?

And it analyses each dimension at three levels:

1. **Conceptual Level:** What is the system about? (Business logic, no technical details)
2. **Logical Level:** How is it organised? (Structures and rules, still technology-independent)
3. **Physical Level:** How is it implemented? (Specific hardware, software, and code)

---

**The Three Levels in Detail**

**Conceptual Level**

At this level, you describe the system in business terms, ignoring all technology. You answer: what entities exist, what data do they hold, and how do they relate?

This produces:
- **MCD (Modèle Conceptuel des Données):** The Conceptual Data Model. This is essentially an ER diagram — entities, attributes, and relationships.
- **MCT (Modèle Conceptuel des Traitements):** The Conceptual Processing Model. Describes what business operations occur.

*Real-life analogy:* The conceptual level is like writing the job description for a new employee. You describe what they will do and what information they will handle, without specifying which computer they will use.

---

**Logical Level**

At this level, you translate the conceptual model into a structure suitable for implementation but still independent of a specific database product.

This produces:
- **MLD (Modèle Logique des Données):** The Logical Data Model. Translates the MCD into tables, with primary keys, foreign keys, and normalised structure.
- **MLT (Modèle Logique des Traitements):** The Logical Processing Model. Describes processing in terms of programs, files, and data flows.

*Real-life analogy:* The logical level is like creating the detailed workflow document. You now say "this person will fill in Form A, submit it to the clerk, who will enter it into the system." Still no specific technology mentioned.

---

**Physical Level**

At this level, you implement the actual system.

This produces:
- **MPD (Modèle Physique des Données):** The Physical Data Model. Actual SQL CREATE TABLE statements for a specific DBMS (MySQL, Oracle, etc.).
- **MPT (Modèle Physique des Traitements):** Actual programs, code, and hardware configurations.

*Real-life analogy:* The physical level is where you actually hire the person, give them a specific computer, specific software, and a specific desk.

---

**Translating MCD to MLD (Conceptual to Logical)**

The translation follows clear rules:

1. Each **entity** in the MCD becomes a **table** in the MLD.

2. Each **attribute** of an entity becomes a **column** in its table.

3. The **identifier** (key) of an entity becomes the **primary key** of its table.

4. For a **1:N relationship:** The primary key of the "1" side is added as a foreign key in the "N" side table.

5. For a **M:N relationship:** A new junction table is created with the primary keys of both entities as foreign keys (and as a composite primary key). Any attributes of the relationship become columns of this table.

6. For a **1:1 relationship:** The primary key of one entity is added as a foreign key in the other.

---

**Human-Computer Interface (HCI)**

HCI is the study of how people interact with computer systems. In the context of MERISE and information systems, it involves designing the interface through which users access the database.

Good HCI principles for database interfaces:

**Ergonomics:** Forms and screens should minimise user effort. Input fields should be logically grouped. Labels should be clear. Error messages should be helpful.

**Data organisation:** Information should be presented in the order users need it. Related fields should be close together.

**Control:** The system should validate input before it reaches the database. Mandatory fields, format checks (e.g., dates must look like dates), and range checks reduce the number of bad records in the database.

**Coding:** Codes and abbreviations (like M/F for gender, or department codes) reduce data entry time and errors, but must be documented and consistently applied.

*Real-life analogy:* HCI design is like designing a physical form for a government office. The form asks for information in a logical order, uses tick boxes where possible, and has clear labels to minimise mistakes.
          `,
          questions: [
            { q: "What does MERISE stand for?", a: "Méthode d'Etude et de Réalisation Informatique pour les Systèmes d'Entreprise. A French methodology for information system design." },
            { q: "What are the two dimensions of analysis in MERISE?", a: "The data dimension (what is stored) and the processing dimension (what is done with it)." },
            { q: "What are the three levels of MERISE?", a: "Conceptual, Logical, and Physical levels." },
            { q: "What is the conceptual level concerned with?", a: "Describing the system in business terms, independent of all technology. What exists and what happens." },
            { q: "What is the MCD?", a: "Modèle Conceptuel des Données — the Conceptual Data Model. It is the MERISE equivalent of an ER diagram." },
            { q: "What is the MCT?", a: "Modèle Conceptuel des Traitements — the Conceptual Processing Model. Describes what business operations the system performs." },
            { q: "What is the MLD?", a: "Modèle Logique des Données — the Logical Data Model. Translates the MCD into tables with keys and normalised structure." },
            { q: "What is the MPD?", a: "Modèle Physique des Données — the Physical Data Model. Contains actual SQL statements for a specific DBMS." },
            { q: "At which level is SQL used?", a: "The physical level, when the logical design is translated into actual database creation scripts for a specific DBMS." },
            { q: "How is a 1:N relationship translated from MCD to MLD?", a: "The primary key of the '1' side is added as a foreign key in the table on the 'N' side." },
            { q: "How is an M:N relationship translated from MCD to MLD?", a: "A new junction table is created with the primary keys of both entities as foreign keys and together as the composite primary key." },
            { q: "How is a 1:1 relationship translated from MCD to MLD?", a: "The primary key of one entity is added as a foreign key in the other entity's table. Typically the more dependent entity receives the foreign key." },
            { q: "What does HCI stand for?", a: "Human-Computer Interface (or Human-Computer Interaction)." },
            { q: "Why is HCI important in information system design?", a: "Because even the best database is useless if users cannot interact with it efficiently and accurately. Poor interfaces lead to data entry errors." },
            { q: "What is ergonomics in the context of HCI?", a: "Designing interfaces so they match how humans naturally work, minimising effort, errors, and fatigue." },
            { q: "What is input validation and why does it matter?", a: "Checking that data entered by a user is in the correct format and range before saving it to the database, preventing bad data from entering the system." },
            { q: "Give an example of a format check.", a: "Ensuring a date field contains a valid date like 2024-01-15 and not arbitrary text like 'soon'." },
            { q: "Give an example of a range check.", a: "Ensuring a student's grade is between 0 and 100." },
            { q: "What is a mandatory field check?", a: "Ensuring certain fields are not left empty. For example, a student's name and ID must always be provided." },
            { q: "What is data coding and why is it used?", a: "Using short codes (M/F for gender, SWE for Software Engineering) to speed data entry and reduce errors." },
            { q: "What is the logical level's role in MERISE?", a: "To bridge the conceptual design and the physical implementation, defining structures (tables, keys) without committing to a specific technology." },
            { q: "What is the physical level's role in MERISE?", a: "To implement the actual system: writing SQL, deploying hardware, coding applications." },
            { q: "What is the difference between MCT and MLD?", a: "The MCT describes what operations the system performs (processing). The MLD describes what data the system stores (data structure)." },
            { q: "What is an information system?", a: "An organised combination of people, hardware, software, communications, and data that collects, processes, stores, and distributes information." },
            { q: "Why does MERISE separate data and processing?", a: "Because they change for different reasons and at different rates. Data structures evolve with the organisation; processes evolve with workflows. Separating them improves maintainability." },
            { q: "What comes before the MCD in the MERISE process?", a: "A requirements analysis phase where analysts interview users, observe workflows, and document what the system must do." },
            { q: "What is the purpose of the MLT?", a: "To describe in abstract terms how processing is organised into programs, procedures, and data flows, independent of specific programming languages." },
            { q: "What is the purpose of the MPT?", a: "To describe the actual physical implementation of processing: specific programs, languages, and execution environments." },
            { q: "How does MERISE compare to the Unified Modelling Language (UML)?", a: "MERISE is primarily used in French-speaking countries for structured analysis and design, especially for databases. UML is used globally for object-oriented system design. They serve similar purposes but use different notations." },
            { q: "What is a SADT?", a: "Structured Analysis and Design Technique — another methodology for analysing and designing systems, similar to MERISE but using activity diagrams." },
            { q: "What happens during the maintenance phase of a software project?", a: "After deployment, the system is monitored, bugs are fixed, and features are updated as user requirements change." },
            { q: "What is documentation in the software lifecycle?", a: "Written materials that explain how to use, maintain, and extend the system — including user manuals, technical specifications, and database schemas." },
            { q: "Why is documentation important?", a: "Without documentation, future developers cannot understand or maintain the system. Documentation ensures continuity even when the original team leaves." },
            { q: "What is a test phase in software development?", a: "The phase where the system is checked against requirements. Includes unit testing (individual components) and integration testing (components working together)." },
            { q: "What is the cost of the detail study phase?", a: "The expense of thoroughly analysing requirements, designing the system, and producing detailed specifications before development begins." },
            { q: "Why is cost estimation important in MERISE?", a: "To determine whether the proposed system is worth building, and to plan resources and timelines for the project." },
            { q: "What are software tools used for in MERISE-based projects?", a: "CASE (Computer-Aided Software Engineering) tools like Jmerise, Looping, or PowerAMC help draw MCD/MLD diagrams and auto-generate SQL scripts." },
            { q: "What is a CASE tool?", a: "Computer-Aided Software Engineering tool — software that helps analysts and developers design, document, and sometimes auto-generate code for information systems." },
            { q: "What is Looping in the context of MERISE?", a: "A popular free CASE tool used in Cameroonian and French universities to draw MCD/MLD diagrams for MERISE-based database design." },
            { q: "What is the relationship between the MCD and the MLD?", a: "The MLD is a direct translation of the MCD, following specific rules to convert entities, attributes, and relationships into tables and keys." },
            { q: "What are the benefits of using a methodology like MERISE?", a: "It provides a structured, systematic approach to system design, reducing errors, improving communication, and producing consistent documentation." },
            { q: "What is process organisation in the context of MERISE?", a: "Identifying and structuring the business processes that the information system will support, including their sequence, triggers, and responsibilities." },
            { q: "What is the determination of the nature of processing?", a: "Classifying each process as manual or automated, batch or real-time, to decide how the system should handle it." },
            { q: "What is a batch process?", a: "A processing mode where operations are accumulated and executed together at a scheduled time, rather than immediately. For example, generating monthly payslips." },
            { q: "What is a real-time process?", a: "A processing mode where operations are executed immediately in response to an event, such as a bank balance update when a payment is made." },
            { q: "What is a data flow in an information system?", a: "The movement of data from one component of the system to another, such as from a form, through an application, to a database." },
            { q: "What is the purpose of process modelling in MERISE?", a: "To understand and document all the operations the system must perform, so that the software and database can be designed to support them." },
            { q: "What distinguishes MERISE from a pure ER approach?", a: "MERISE is a complete project methodology covering data, processing, and all three levels of abstraction. An ER model only addresses the conceptual data design." },
            { q: "What is a system boundary?", a: "The definition of what is inside the system (what it handles) and what is outside (what it communicates with but does not control)." },
            { q: "Give an example of translating a simple MCD to MLD.", a: "MCD: Entity Student (StudentID, Name), Entity Course (CourseID, CourseName), Relationship Enrolls (M:N). MLD: Student(StudentID PK, Name), Course(CourseID PK, CourseName), Enrollment(StudentID FK, CourseID FK)." }
          ]
        }
      ]
    }
  ]
};

export default function App() {
  const [activeTopicId, setActiveTopicId] = useState(COURSE_DATA.topics[0].id);
  const [activeSubtopicId, setActiveSubtopicId] = useState(COURSE_DATA.topics[0].subtopics[0].id);
  const [view, setView] = useState("lesson"); // "lesson" | "quiz"
  const [quizState, setQuizState] = useState({ index: 0, revealed: false, score: 0, done: false });
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeTopic = COURSE_DATA.topics.find(t => t.id === activeTopicId);
  const activeSubtopic = activeTopic?.subtopics.find(s => s.id === activeSubtopicId);

  function selectSubtopic(topicId, subtopicId) {
    setActiveTopicId(topicId);
    setActiveSubtopicId(subtopicId);
    setView("lesson");
    setQuizState({ index: 0, revealed: false, score: 0, done: false });
    setSidebarOpen(false);
  }

  function startQuiz() {
    setView("quiz");
    setQuizState({ index: 0, revealed: false, score: 0, done: false });
  }

  function revealAnswer() {
    setQuizState(s => ({ ...s, revealed: true }));
  }

  function nextQuestion(correct) {
    const qs = activeSubtopic.questions;
    const newScore = quizState.score + (correct ? 1 : 0);
    const nextIndex = quizState.index + 1;
    if (nextIndex >= qs.length) {
      setQuizState({ ...quizState, score: newScore, done: true, revealed: false });
    } else {
      setQuizState({ index: nextIndex, revealed: false, score: newScore, done: false });
    }
  }

  function renderContent(text) {
    const lines = text.trim().split("\n");
    const elements = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (line.startsWith("**") && line.endsWith("**") && !line.slice(2, -2).includes("**")) {
        const heading = line.slice(2, -2);
        elements.push(
          <h3 key={i} style={{ color: "#c9a84c", fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginTop: "1.5rem", marginBottom: "0.4rem" }}>
            {heading}
          </h3>
        );
      } else if (line.startsWith("---")) {
        elements.push(<hr key={i} style={{ border: "none", borderTop: "1px solid #2a2a2a", margin: "1rem 0" }} />);
      } else if (line.match(/^\|.+\|$/)) {
        // Table
        const tableLines = [];
        while (i < lines.length && lines[i].match(/^\|.+\|$/)) {
          tableLines.push(lines[i]);
          i++;
        }
        const headerCells = tableLines[0].split("|").filter(c => c.trim());
        const bodyRows = tableLines.slice(2);
        elements.push(
          <div key={`table-${i}`} style={{ overflowX: "auto", margin: "1rem 0" }}>
            <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "0.82rem" }}>
              <thead>
                <tr>
                  {headerCells.map((c, j) => (
                    <th key={j} style={{ border: "1px solid #333", padding: "6px 10px", background: "#1a1a1a", color: "#c9a84c", textAlign: "left" }}>{c.trim()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, ri) => {
                  const cells = row.split("|").filter(c => c.trim());
                  return (
                    <tr key={ri}>
                      {cells.map((c, ci) => (
                        <td key={ci} style={{ border: "1px solid #2a2a2a", padding: "5px 10px", color: "#ccc" }}>{c.trim()}</td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
        continue;
      } else if (line.startsWith("```")) {
        const lang = line.slice(3).trim();
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        elements.push(
          <pre key={`code-${i}`} style={{ background: "#0d0d0d", border: "1px solid #2a2a2a", borderRadius: "6px", padding: "1rem", overflowX: "auto", fontSize: "0.8rem", color: "#a8d8a8", margin: "1rem 0", lineHeight: 1.6 }}>
            <code>{codeLines.join("\n")}</code>
          </pre>
        );
      } else if (line.trim() === "") {
        elements.push(<div key={i} style={{ height: "0.5rem" }} />);
      } else {
        // Inline bold and italic
        const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
        elements.push(
          <p key={i} style={{ color: "#ccc", lineHeight: 1.75, fontSize: "0.9rem", margin: "0.2rem 0" }}>
            {parts.map((part, pi) => {
              if (part.startsWith("**") && part.endsWith("**")) return <strong key={pi} style={{ color: "#e8d5a3" }}>{part.slice(2, -2)}</strong>;
              if (part.startsWith("*") && part.endsWith("*")) return <em key={pi} style={{ color: "#aaa" }}>{part.slice(1, -1)}</em>;
              return part;
            })}
          </p>
        );
      }
      i++;
    }
    return elements;
  }

  const gold = "#c9a84c";
  const dark = "#111";
  const panel = "#161616";
  const border = "#222";

  return (
    <div style={{ display: "flex", height: "100vh", background: dark, color: "#ccc", fontFamily: "'Georgia', serif", overflow: "hidden" }}>
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", zIndex: 10 }} />
      )}

      {/* Sidebar */}
      <div style={{
        position: window.innerWidth < 700 ? "fixed" : "relative",
        left: sidebarOpen || window.innerWidth >= 700 ? 0 : "-280px",
        top: 0, bottom: 0,
        width: "260px", minWidth: "260px",
        background: "#0e0e0e",
        borderRight: `1px solid ${border}`,
        overflowY: "auto",
        zIndex: 20,
        transition: "left 0.3s ease",
        display: "flex", flexDirection: "column"
      }}>
        <div style={{ padding: "1.2rem 1rem 0.8rem", borderBottom: `1px solid ${border}` }}>
          <div style={{ color: gold, fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: "bold", lineHeight: 1.3 }}>SWE 124</div>
          <div style={{ color: "#888", fontSize: "0.72rem", marginTop: "2px" }}>Database & MERISE I</div>
        </div>
        <div style={{ flex: 1, padding: "0.8rem 0" }}>
          {COURSE_DATA.topics.map(topic => (
            <div key={topic.id}>
              <div style={{ padding: "0.5rem 1rem", color: gold, fontSize: "0.75rem", fontWeight: "bold", letterSpacing: "0.05em", textTransform: "uppercase", opacity: 0.8 }}>
                {topic.icon} {topic.title}
              </div>
              {topic.subtopics.map(sub => (
                <div
                  key={sub.id}
                  onClick={() => selectSubtopic(topic.id, sub.id)}
                  style={{
                    padding: "0.5rem 1rem 0.5rem 1.5rem",
                    cursor: "pointer",
                    fontSize: "0.82rem",
                    color: activeSubtopicId === sub.id ? gold : "#999",
                    background: activeSubtopicId === sub.id ? "#1a1505" : "transparent",
                    borderLeft: activeSubtopicId === sub.id ? `3px solid ${gold}` : "3px solid transparent",
                    transition: "all 0.15s"
                  }}
                >
                  {sub.title}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar */}
        <div style={{ padding: "0.8rem 1.2rem", borderBottom: `1px solid ${border}`, display: "flex", alignItems: "center", gap: "1rem", background: panel, flexShrink: 0 }}>
          <button onClick={() => setSidebarOpen(o => !o)} style={{ background: "none", border: "none", color: gold, fontSize: "1.2rem", cursor: "pointer", display: window.innerWidth >= 700 ? "none" : "block" }}>☰</button>
          <div style={{ flex: 1 }}>
            <div style={{ color: gold, fontFamily: "'Playfair Display', serif", fontSize: "1rem" }}>{activeSubtopic?.title}</div>
            <div style={{ color: "#666", fontSize: "0.72rem" }}>{activeTopic?.title}</div>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button onClick={() => setView("lesson")} style={{ padding: "0.35rem 0.8rem", fontSize: "0.78rem", background: view === "lesson" ? gold : "transparent", color: view === "lesson" ? "#111" : "#888", border: `1px solid ${view === "lesson" ? gold : "#333"}`, borderRadius: "4px", cursor: "pointer", fontFamily: "inherit" }}>
              Lesson
            </button>
            <button onClick={startQuiz} style={{ padding: "0.35rem 0.8rem", fontSize: "0.78rem", background: view === "quiz" ? gold : "transparent", color: view === "quiz" ? "#111" : "#888", border: `1px solid ${view === "quiz" ? gold : "#333"}`, borderRadius: "4px", cursor: "pointer", fontFamily: "inherit" }}>
              50 Questions
            </button>
          </div>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, overflowY: "auto", padding: "1.5rem" }}>
          {view === "lesson" && activeSubtopic && (
            <div style={{ maxWidth: "720px", margin: "0 auto" }}>
              {renderContent(activeSubtopic.content)}
              <div style={{ marginTop: "2rem", padding: "1rem", background: "#0e0e0e", borderRadius: "8px", border: `1px solid ${border}`, textAlign: "center" }}>
                <div style={{ color: "#888", fontSize: "0.82rem", marginBottom: "0.6rem" }}>Ready to test yourself on this topic?</div>
                <button onClick={startQuiz} style={{ padding: "0.5rem 1.5rem", background: gold, color: "#111", border: "none", borderRadius: "4px", cursor: "pointer", fontFamily: "inherit", fontWeight: "bold", fontSize: "0.9rem" }}>
                  Start 50 Questions
                </button>
              </div>
            </div>
          )}

          {view === "quiz" && activeSubtopic && (
            <div style={{ maxWidth: "620px", margin: "0 auto" }}>
              {quizState.done ? (
                <div style={{ textAlign: "center", padding: "2rem" }}>
                  <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🎓</div>
                  <div style={{ color: gold, fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", marginBottom: "0.5rem" }}>Quiz Complete</div>
                  <div style={{ color: "#ccc", fontSize: "1.1rem", marginBottom: "0.3rem" }}>
                    Score: <strong style={{ color: gold }}>{quizState.score}</strong> / {activeSubtopic.questions.length}
                  </div>
                  <div style={{ color: "#888", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                    {quizState.score === activeSubtopic.questions.length ? "Perfect score! Exceptional." :
                      quizState.score >= activeSubtopic.questions.length * 0.8 ? "Excellent work. You have a strong grasp of this topic." :
                      quizState.score >= activeSubtopic.questions.length * 0.6 ? "Good effort. Review the questions you missed." :
                      "Keep studying this topic and try again."}
                  </div>
                  <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center" }}>
                    <button onClick={startQuiz} style={{ padding: "0.5rem 1.2rem", background: gold, color: "#111", border: "none", borderRadius: "4px", cursor: "pointer", fontFamily: "inherit", fontWeight: "bold" }}>
                      Retry
                    </button>
                    <button onClick={() => setView("lesson")} style={{ padding: "0.5rem 1.2rem", background: "transparent", color: gold, border: `1px solid ${gold}`, borderRadius: "4px", cursor: "pointer", fontFamily: "inherit" }}>
                      Back to Lesson
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  {/* Progress */}
                  <div style={{ marginBottom: "1.2rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", color: "#888", fontSize: "0.78rem", marginBottom: "0.4rem" }}>
                      <span>Question {quizState.index + 1} of {activeSubtopic.questions.length}</span>
                      <span style={{ color: gold }}>Score: {quizState.score}</span>
                    </div>
                    <div style={{ background: "#222", borderRadius: "4px", height: "4px" }}>
                      <div style={{ background: gold, height: "4px", borderRadius: "4px", width: `${((quizState.index) / activeSubtopic.questions.length) * 100}%`, transition: "width 0.3s" }} />
                    </div>
                  </div>

                  {/* Question card */}
                  <div style={{ background: panel, border: `1px solid ${border}`, borderRadius: "8px", padding: "1.5rem", marginBottom: "1rem" }}>
                    <div style={{ color: gold, fontSize: "0.72rem", marginBottom: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Question</div>
                    <div style={{ color: "#e8e8e8", fontSize: "1rem", lineHeight: 1.6 }}>
                      {activeSubtopic.questions[quizState.index].q}
                    </div>
                  </div>

                  {/* Answer card */}
                  {!quizState.revealed ? (
                    <button onClick={revealAnswer} style={{ width: "100%", padding: "0.8rem", background: "transparent", color: "#888", border: `1px dashed #444`, borderRadius: "8px", cursor: "pointer", fontFamily: "inherit", fontSize: "0.9rem" }}>
                      Tap to reveal answer
                    </button>
                  ) : (
                    <div>
                      <div style={{ background: "#0a1a0a", border: `1px solid #1a3a1a`, borderRadius: "8px", padding: "1.2rem", marginBottom: "1rem" }}>
                        <div style={{ color: "#5a9a5a", fontSize: "0.72rem", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Answer</div>
                        <div style={{ color: "#c8e8c8", fontSize: "0.9rem", lineHeight: 1.7 }}>
                          {activeSubtopic.questions[quizState.index].a}
                        </div>
                      </div>
                      <div style={{ display: "flex", gap: "0.8rem" }}>
                        <button onClick={() => nextQuestion(false)} style={{ flex: 1, padding: "0.6rem", background: "#1a0a0a", color: "#c05050", border: "1px solid #3a1a1a", borderRadius: "6px", cursor: "pointer", fontFamily: "inherit", fontSize: "0.85rem" }}>
                          ✗ Missed it
                        </button>
                        <button onClick={() => nextQuestion(true)} style={{ flex: 1, padding: "0.6rem", background: "#0a1a0a", color: "#50c050", border: "1px solid #1a3a1a", borderRadius: "6px", cursor: "pointer", fontFamily: "inherit", fontSize: "0.85rem" }}>
                          ✓ Got it
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
