# Task

### Real Skills. Real Tasks. Real Opportunities.

Task is a structured micro-task marketplace that connects university students across Africa with individuals, businesses, startups, researchers, NGOs, and organizations that need specific tasks completed.

The platform enables students to earn income, gain practical experience, develop their skills, and build a verifiable record of completed work. At the same time, clients gain access to affordable assistance for clearly defined digital, creative, research, administrative, and real-world tasks.

Unlike conventional freelancing platforms that allow unrestricted job postings, Task uses predefined task categories and structured templates. This ensures that every opportunity has a clear scope, expected deliverables, budget, deadline, and acceptance criteria.

---

## Table of Contents

- [About Task](#about-task)
- [Buildathon Track](#buildathon-track)
- [Problem Statement](#problem-statement)
- [Our Solution](#our-solution)
- [Target Users](#target-users)
- [Task Categories](#task-categories)
- [How Task Works](#how-task-works)
- [Core Features](#core-features)
- [Business and Payment Model](#business-and-payment-model)
- [Stripe Integration](#stripe-integration)
- [Technology Stack](#technology-stack)
- [Project Architecture](#project-architecture)
- [Getting Started](#getting-started)
- [Environment Variables and Security](#environment-variables-and-security)
- [AI and Third-Party Components](#ai-and-third-party-components)
- [Current Status and Limitations](#current-status-and-limitations)
- [Future Development](#future-development)
- [Contributing](#contributing)
- [License](#license)

---

## About Task

Many university students possess practical skills and abilities that can provide value to individuals and organizations. However, finding opportunities to monetize these abilities, gain professional experience, and establish a credible work history can be challenging.

At the same time, individuals, businesses, startups, researchers, and organizations regularly need assistance with smaller activities but may not have the resources or need to employ full-time workers.

Task bridges this gap by creating a structured marketplace where clients can publish predefined tasks and students can discover, apply for, and complete suitable opportunities.

Our goal is to make practical work opportunities more accessible to university students while helping clients get specific tasks completed efficiently.

## Buildathon Track

**Event:** Ilorin Stripe Buildathon 2026

**Selected Track:** Track 3 — Cross-Border Commerce and Marketplaces.

Task aligns with this track by connecting clients with independent service providers through a digital marketplace.

The platform provides a structured environment for clients to request services, discover suitable students, fund tasks, and manage the delivery of completed work.

Task also has the potential to support cross-border digital service opportunities by connecting clients and student service providers across different African countries, subject to payment, currency, and operational availability.

## Problem Statement

University students across Africa face several challenges:

- Limited access to flexible income opportunities.
- Difficulty gaining practical work experience while studying.
- Limited professional networks and access to potential clients.
- Difficulty demonstrating practical abilities beyond academic qualifications.
- Limited opportunities to build a verifiable record of completed work.

Similarly, individuals, small businesses, startups, researchers, and organizations frequently need assistance with specific activities but may find traditional recruitment and freelancing arrangements unnecessarily expensive or complicated.

There is a need for a platform that connects these groups through accessible, structured, and clearly defined work opportunities.

## Our Solution

Task provides a structured micro-task marketplace where clients can select from approved task categories and predefined templates.

Rather than allowing unrestricted job postings, the platform guides clients through a structured process for defining the work required.

Each task includes relevant details such as:

- Task category and type.
- Scope and quantity of work.
- Expected deliverables.
- Required skills or qualifications.
- Budget.
- Deadline.
- Acceptance criteria.
- Supporting files and reference materials, where applicable.

Students can browse available opportunities, apply for suitable tasks, complete assigned work, and receive payment for approved deliverables.

Task is designed to make smaller work opportunities more accessible while helping students gain income, practical experience, and a verifiable work history.

## Target Users

### Students

University students across Africa who want to:

- Earn income while studying.
- Find flexible work opportunities.
- Monetize their existing skills.
- Gain practical experience.
- Build a portfolio and work history.
- Develop professional relationships.

### Clients

Individuals, businesses, startups, researchers, NGOs, and organizations that want to:

- Delegate specific tasks.
- Access affordable assistance.
- Find students with relevant skills.
- Complete short-term activities.
- Obtain research, creative, administrative, digital, and real-world support.

## Task Categories

Task uses predefined categories and task templates to ensure that every published opportunity has a clear scope and expected outcome.

The initial task catalogue includes the following categories:

### 1. Presentation and Document Services

- PowerPoint presentation creation.
- Presentation formatting and redesign.
- CV and resume formatting.
- Microsoft Word document formatting.
- PDF-to-editable document conversion.
- Report proofreading and formatting.
- Meeting summaries.
- Document template creation.

### 2. Graphic Design

- Promotional flyer design.
- Event poster design.
- Social media graphics.
- Business card design.
- Basic logo design.
- YouTube thumbnail design.
- Advertising banners.
- Product promotional graphics.

### 3. Video and Audio Services

- Short-form video editing.
- Promotional video creation.
- Video subtitles and captions.
- Audio transcription.
- Audio cleanup.
- Short video clip extraction.
- Simple video intros and outros.

### 4. Research and Information Gathering

- Company and startup research.
- Business directory compilation.
- Market research surveys.
- Public industry information gathering.
- Competitor research.
- Product and service comparisons.
- Local market research.
- Research summaries.

### 5. Data Entry and Spreadsheet Management

- Spreadsheet data entry.
- Excel and Google Sheets formatting.
- Record organization.
- Data categorization.
- Contact directory compilation.
- Dataset cleaning and organization.
- Product uploads to online stores.
- Public business information verification.

### 6. Administrative and Virtual Assistance

- Digital file organization.
- Social media post scheduling.
- Meeting agenda preparation.
- Calendar organization.
- Invoice preparation and formatting.
- Basic business report preparation.
- Approved email and information sorting.
- Customer record organization.

### 7. Digital and Technology Services

- Simple template-based website creation.
- Basic HTML and CSS modifications.
- Simple landing page creation.
- Website content uploads and organization.
- Online form creation.
- Basic digital tool configuration.
- Simple technical assistance.

### 8. Translation and Language Localization

- English-to-Yoruba translation.
- English-to-Hausa translation.
- English-to-Igbo translation.
- English-to-Swahili translation.
- Translation review.
- Promotional content localization.
- Subtitle and caption language review.

### 9. Social Media and E-commerce Support

- Product description writing.
- Social media caption preparation.
- Content calendar creation.
- Social media post scheduling.
- Online store product uploads.
- Product catalogue organization.
- Promotional content preparation.
- Product categorization.

### 10. Customer Support and Communication

- Responding to predefined customer inquiries.
- Customer feedback organization.
- Complaint categorization.
- FAQ preparation.
- Customer support documentation.
- Basic chat assistance using approved scripts.

### 11. AI Data and Evaluation Services

- Image labeling.
- Text categorization.
- Audio classification.
- AI-generated response evaluation.
- Identification of inaccurate AI responses.
- Comparison of AI model responses.
- AI-generated content accuracy review.
- Chatbot conversation evaluation.
- Machine-generated translation verification.
- Dataset annotation.

### 12. Real-World Content Collection and Verification

- Specified product photography.
- Location and activity video collection.
- Physical store product information collection.
- Public business information verification.
- Approved in-person surveys.
- Customer feedback collection.
- Specified location observations.
- Local product and service information gathering.

Additional approved task types may include basic bookkeeping, invoice preparation, event research and planning assistance, survey creation, online form creation, product research, basic proofreading, and simple promotional copywriting.

### Structured Task Catalogue Policy

Clients cannot publish arbitrary, unrestricted job descriptions.

Every task must belong to an approved category and predefined template. Clients can configure the required parameters, such as quantity, format, budget, deadline, and deliverables.

Additional instructions and reference materials may provide context but cannot replace the required task structure.

**Excluded activities:** Website testing, mobile application testing, usability testing, software quality assurance testing, and related testing tasks are not included in the Task catalogue.

## How Task Works

### Client Workflow

1. Create an account.
2. Access the client dashboard.
3. Select an approved task category.
4. Choose a predefined task template.
5. Complete the required task details.
6. Specify the budget and deadline within the platform's permitted limits.
7. Fund the task through the available payment system.
8. Review applications from interested students.
9. Select a suitable student.
10. Review submitted deliverables.
11. Approve the completed work or request revisions based on the agreed acceptance criteria.

### Student Workflow

1. Create an account.
2. Complete a student profile.
3. Browse available tasks.
4. Review task requirements, budget, and deadline.
5. Apply for suitable opportunities.
6. Get selected by a client.
7. Complete the assigned task.
8. Submit the required deliverables.
9. Receive payment after approval and the applicable payment process.
10. Build a record of completed tasks and experience.

## Core Features

Task is designed around the following capabilities:

- **Role-based accounts:** Separate experiences for students and clients.
- **Structured task creation:** Predefined categories and templates instead of unrestricted job postings.
- **Task marketplace:** A central place for students to discover available opportunities.
- **Student profiles:** Profiles highlighting skills, experience, and completed tasks.
- **Task applications:** Students can apply for available opportunities.
- **Task management:** Track task progress, deadlines, and submissions.
- **Deliverable submission:** Students can submit completed work for client review.
- **Revision requests:** Clients can request changes based on agreed acceptance criteria.
- **Payment processing:** Payment integration designed around the marketplace transaction model.
- **Payment protection workflow:** A planned process for securing task funds and releasing payments according to defined approval rules.
- **Ratings and reviews:** Build trust through feedback and completed task records.
- **Notifications:** Keep students and clients informed about important task updates.

## Business and Payment Model

Task operates as a marketplace connecting clients who need work completed with students who provide the services.

The intended transaction model is:

| Participant | Role                                                                |
| ----------- | ------------------------------------------------------------------- |
| Client      | Requests a task and provides payment.                               |
| Student     | Completes the task and receives payment for approved work.          |
| Task        | Facilitates the marketplace, task management, and payment workflow. |

### Revenue Model

Task intends to generate revenue through a service fee or commission on successfully completed transactions.

The exact fee structure and applicable charges will be determined as the business model develops.

### Money Flow

The intended payment flow is:

1. A client selects a predefined task and funds it.
2. The payment is processed through the supported payment provider.
3. A student is selected to complete the task.
4. The student submits the required deliverables.
5. The client reviews and approves the work.
6. The payment is processed for the student according to the configured marketplace payment arrangement.
7. Task earns its applicable service fee.

The actual payment and payout mechanics depend on the Stripe products, account configuration, and country eligibility available to the platform.

## Stripe Integration

Stripe is intended to support the payment infrastructure of Task.

Since Task is a marketplace involving independent service providers, **Stripe Connect** is the proposed Stripe product for handling the marketplace payment model.

The intended integration may support:

- Client payment collection.
- Connected account onboarding for eligible service providers.
- Marketplace payment handling.
- Platform service fees.
- Payment status tracking.
- Provider transfers or payouts where supported.

### Stripe Money Flow

| Question                          | Task's Intended Model                                                                 |
| --------------------------------- | ------------------------------------------------------------------------------------- |
| Who pays?                         | The client requesting the task.                                                       |
| Who receives the service payment? | The student completing the task.                                                      |
| What does Task do?                | Facilitates task discovery, assignment, delivery, approval, and payment coordination. |
| How does Task earn revenue?       | Through a service fee or commission on completed transactions.                        |

### Stripe Testing and Production

During development, Stripe test mode or a sandbox environment will be used to demonstrate the payment workflow.

Test transactions do not move real money and must not be presented as live payments or payouts.

The repository documentation will distinguish between:

- Implemented Stripe functionality.
- Test-mode payment behaviour.
- Mocked or simulated functionality.
- Unimplemented payment and payout functionality.
- Requirements for production deployment.

Live payment processing and payouts will require appropriate Stripe account verification, product availability, supported-country eligibility, and production configuration.

For more information:

- [Stripe Connect Documentation](https://docs.stripe.com/connect)
- [Stripe Testing Documentation](https://docs.stripe.com/testing)
- [Stripe API Key Security](https://docs.stripe.com/keys)
- [Stripe Global Availability](https://stripe.com/global)

## Technology Stack

Task is organized as a monorepo containing separate frontend and backend applications.

| Area                | Technology        |
| ------------------- | ----------------- |
| Frontend framework  | Next.js           |
| Frontend language   | TypeScript        |
| Styling             | Tailwind CSS      |
| UI components       | shadcn/ui         |
| Backend runtime     | Node.js           |
| Backend framework   | Express.js        |
| Backend language    | TypeScript        |
| Database            | PostgreSQL        |
| ORM                 | Prisma            |
| Validation          | Zod               |
| Form management     | React Hook Form   |
| API data management | TanStack Query    |
| Client-side state   | Zustand           |
| Payment processing  | Stripe            |
| Monorepo management | pnpm Workspaces   |
| API documentation   | Swagger / OpenAPI |
| Testing             | Vitest            |

The technology stack may evolve as development progresses.

## Project Architecture

Task follows a monorepo architecture that keeps the frontend and backend in separate applications while allowing them to share relevant resources.

```text
task/
│
├── client/                     # Next.js frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── README.md
│
├── server/                     # Express backend
│   ├── prisma/
│   ├── src/
│   ├── package.json
│   └── README.md
│
├── packages/
│   └── shared/                 # Shared types and schemas
│
├── docs/                       # Additional documentation
│
├── package.json                # Root workspace configuration
├── pnpm-workspace.yaml
├── .gitignore
└── README.md
```

### Client

The `client/` directory contains the Next.js frontend application, including pages, layouts, reusable components, user interfaces, and API integration.

See [`client/README.md`](./client/README.md) for frontend-specific setup and development instructions.

### Server

The `server/` directory contains the Express backend application, including API routes, business logic, authentication, database operations, and payment integration.

See [`server/README.md`](./server/README.md) for backend-specific setup and development instructions.

### Shared Package

The `packages/shared/` directory is intended for reusable resources shared between the frontend and backend, such as TypeScript types and validation schemas.

## Getting Started

### Prerequisites

Before setting up the project, ensure you have:

- Node.js installed.
- pnpm installed.
- Git installed.
- PostgreSQL available for local development.

### Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate into the project directory:

```bash
cd task
```

Install the monorepo dependencies:

```bash
pnpm install
```

Configure the environment variables using the `.env.example` files provided for the client and server.

Start the frontend and backend development servers using the scripts defined in the root `package.json`.

For detailed setup instructions, refer to:

- [Client Setup](./client/README.md)
- [Server Setup](./server/README.md)

**Note:** These instructions describe the intended development workflow. The exact commands will be finalized alongside the application configuration.

## Environment Variables and Security

The application may require environment variables for:

- Database connection.
- Authentication configuration.
- Frontend and backend URLs.
- Stripe public and secret keys.
- Stripe webhook signing secret.
- File storage configuration.

Security requirements:

- Never commit `.env` files or API secrets.
- Keep Stripe secret keys exclusively on the server.
- Never expose secret keys in frontend code or browser bundles.
- Use Stripe test keys during development.
- Keep test and live environments separate.
- Verify payment status on the server or through the appropriate Stripe webhook event flow.
- Never rely solely on a browser redirect to confirm a successful payment.
- Never collect or store raw card numbers or CVCs in the application.

## AI and Third-Party Components

AI-assisted development tools may be used for research, planning, code generation, debugging, testing, and design.

All generated code must be reviewed and tested before inclusion in the project.

Material AI-generated components, third-party libraries, external services, and substantial starter templates will be identified here as they are incorporated into the application.

All external components must be used in accordance with their respective licences and attribution requirements.

The team remains responsible for understanding, validating, and explaining the submitted implementation.

## Current Status and Limitations

Task is under development.

The project is focused on establishing a reliable foundation for the marketplace and implementing its core user journeys.

The features described in this README represent the intended product direction. They should not be interpreted as confirmation that every feature has already been implemented.

The following areas require implementation and verification as development progresses:

- Frontend user interfaces.
- Authentication and user roles.
- Student and client profiles.
- Predefined task categories and templates.
- Structured task creation.
- Task applications and selection.
- Deliverable submission and approval.
- Stripe payment integration.
- Marketplace connected account onboarding and payouts.
- Notifications and reviews.

Any mocked, simulated, or incomplete functionality will be clearly identified in the relevant documentation.

## Future Development

Potential areas of future development include:

- Expanding the marketplace to more African countries.
- Supporting additional African languages.
- Improving student skill verification.
- Introducing additional task categories and templates.
- Developing student performance and reliability indicators.
- Supporting additional payment and payout methods.
- Building partnerships with universities and organizations.
- Improving task discovery and student-task matching.

## Contributing

Contributions, suggestions, and feedback are welcome.

To contribute:

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Test your changes.
5. Submit a pull request with a clear description.

Please ensure that contributions align with Task's goal of providing a structured and accessible micro-task marketplace.

## License

The licensing terms for this project will be specified as the project progresses.

---

**Task — Real Skills. Real Tasks. Real Opportunities.**
