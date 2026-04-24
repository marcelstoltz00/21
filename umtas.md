
1 Introduction
This document serves as the Software Requirements and Design Specification (SRS) for the Timetable Scheduling System, developed as part of the COS301 Capstone Project 2026. It outlines the functional requirements, use cases, domain models, and architectural decisions for the system at the Demo 1 milestone.

The system is designed to solve the complex problem of academic timetable generation and distribution across one or more universities. The document follows an incremental Agile approach; sections will be updated and refined in subsequent demos, with prior versions preserved in the appendix.


2 Project Owner
[TODO: Insert client/project owner name, organisation, and contact details here.]

Example:

Name: [Client Full Name]
Organisation: [University / Company Name]
Email: [client@email.com]
Role: [e.g. Head of Scheduling, IT Director]


3 Project Vision and Objectives
Vision
The vision of the Timetable Scheduling System is to provide a flexible, scalable, and intelligent platform for automated academic timetable generation and distribution that can serve multiple universities without requiring significant customisation effort per institution.

Universities currently face significant operational challenges when constructing timetables manually: scheduling conflicts between venues, lecturers, and student groups, inconsistency across departments, and a lack of tooling to accommodate individual preferences. This system aims to solve these problems through an automated, constraint-based scheduling engine paired with a modular adapter-driven input pipeline.
Objectives
O1: Automate timetable generation using constraint programming to resolve scheduling conflicts between venues, lecturers, and time slots.
O2: Support multiple input methods (PDF upload, API integration, and manual entry via a default frontend) through a core-and-adapter architecture.
O3: Export generated timetables to Google Calendar and standard .ics format for broad accessibility.
O4: Provide university administrators with an analytics dashboard for venue utilisation, lecturer load analysis, and schedule management.
O5: Ensure the system is extensible to new universities by providing template adapters (PDF Parser Parent, API Parser Parent) that can be configured with minimal effort.
O6: Improve performance by caching previously computed timetable solutions to avoid redundant computation for known schedule configurations.