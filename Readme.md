# DIRA: An AI-Powered Public Funds Transparency and Accountability System in Kenya

## Prototype implementation in this repository

The runnable prototype is organised as a small npm-workspaces monorepo:

```text
apps/
  api/                 NestJS REST API and synthetic funding/verification modules
    src/funding/       Funding types, sample records, summary and record endpoints
    src/verification/  Deterministic disbursement-to-receipt comparison and tests
  web/                 React + TypeScript + Vite dashboard
    src/App.tsx        Overview, funding-record and verification views
    src/api.ts         Typed API client
    src/styles.css     Responsive dashboard styling
package.json           Workspace scripts
```

Requirements: Node.js 20 or newer and pnpm 12. From the repository root, run `pnpm install`, then `pnpm dev`. The React app is served at `http://localhost:5173` and the NestJS API at `http://localhost:3000/api`. The NestJS API is also available on its own with `pnpm dev:api`. It provides `GET /api/health`, `GET /api/funding/summary`, `GET /api/funding`, `GET /api/funding/:id`, and `GET /api/verification`. Run `pnpm test` for the verification rule tests and `pnpm build` to build both apps.

All seeded records are synthetic examples. The current prototype is read-only and in-memory; it does not authenticate users, persist records, upload documents, or connect to official government data. Verification results are limited deterministic comparisons and require human review; they are not audit findings or allegations.

## 1. Project Overview

**Project name:** DIRA\
**Proposed title:** *DIRA: An AI-Powered Public Funds Transparency and
Accountability System in Kenya*\
**Geographical scope:** Kenya (national-level vision)\
**Initial implementation approach:** A working prototype using
synthetic, anonymised, public, or otherwise authorised data, followed by
a controlled pilot where access and approvals are available.

DIRA is a proposed digital accountability platform designed to help
analyse public funding information in Kenya. Its initial focus is on
three funding areas:

1.  National Government Constituencies Development Fund (NG-CDF).
2.  National Government Affirmative Action Fund (NGAAF).
3.  Public school capitation.

The system is intended to bring together relevant funding records and
supporting documents, extract information from those documents, compare
financial figures across funding stages, identify inconsistencies and
unusual patterns, and provide evidence-based explanations through an AI
assistant.

DIRA is **not** intended to replace government financial management
systems, conduct official audits, make legal findings, or independently
determine that a person or institution has committed fraud. It is an
analytical and accountability-support tool. Its outputs should identify
matters that may require clarification, verification, or investigation
by authorised people.

## 2. Problem the System Seeks to Address

Information about public funding can exist across different
institutions, programmes, schools, constituencies, project files,
financial statements, reports, and other documents. These records may
use different formats and may not be easy for members of the public or
oversight stakeholders to compare.

Some of the practical challenges DIRA is designed to help address
include:

-   Difficulty locating relevant funding information in multiple
    documents and systems.
-   Difficulty comparing approved allocations with subsequent releases,
    receipts, and reported expenditure.
-   Financial documents that are scanned, inconsistent, or difficult to
    analyse manually.
-   Missing supporting documents or incomplete reporting.
-   Duplicate entries or records that appear inconsistent across
    documents.
-   Limited access to understandable explanations of complex funding
    information.
-   Difficulty identifying unusual patterns across projects, programmes,
    schools, or funding periods.
-   Delays in manually reviewing large volumes of records.

These are problem areas to investigate and validate during requirements
gathering. The project should not claim that every institution has these
problems without evidence from interviews, questionnaires, document
reviews, or other research.

## 3. Overall Aim

To design, develop, and evaluate an AI-powered public funds transparency
and accountability system that analyses authorised information relating
to NG-CDF, NGAAF, and public school capitation in Kenya.

## 4. Specific Objectives

1.  To investigate existing public fund allocation, disbursement,
    receipt, expenditure, and monitoring processes in Kenya, focusing on
    NG-CDF, NGAAF, and public school capitation, in order to identify
    challenges affecting transparency and accountability.
2.  To design a centralized AI-powered system architecture for
    organising and monitoring public funding information, projects,
    programmes, schools, and relevant beneficiaries.
3.  To develop an intelligent document-processing and verification
    mechanism for extracting, validating, and comparing information from
    authorised public financial records and supporting documents.
4.  To implement machine-learning-based anomaly detection, suitable
    predictive analytics, and a conversational AI assistant that
    provides evidence-based accountability insights.
5.  To evaluate the system in terms of document-extraction quality,
    financial verification accuracy, anomaly-detection performance, AI
    answer accuracy, usability, reliability, and security.

## 5. Scope and Funding Domains

Although the three funding areas can share common technical services,
their accountability processes are different. DIRA should therefore use
separate domain modules supported by a shared AI and data platform.

### 5.1 NG-CDF module

The NG-CDF module is intended to organise and analyse information at
constituency, project, and funding-period levels.

Potential information to manage includes:

-   Constituency identity and location.
-   Approved project proposals and project descriptions.
-   Project budgets and approved allocations.
-   Project funding releases or disbursements.
-   Project expenditure records where available.
-   Project implementation milestones and reported progress.
-   Project completion reports and supporting evidence.
-   Bursary programme information and awards, where authorised.
-   Complaints, queries, and follow-up actions.

The system should distinguish project approval, allocation, release,
disbursement, receipt, and expenditure. These terms describe different
stages and must not be treated as interchangeable.

**Possible checks:**

-   Compare an approved project budget with recorded funding releases.
-   Compare reported project expenditure with the available supporting
    documents.
-   Identify repeated or potentially duplicated transaction references.
-   Flag projects with missing progress or completion documentation.
-   Identify large differences between reported progress and available
    evidence.
-   Identify records that refer to inconsistent project names,
    locations, periods, or amounts.

A flagged record is a prompt for review, not proof of misuse of funds.

### 5.2 NGAAF module

The NGAAF module is intended to organise information about programmes,
grants, beneficiary groups, and implementation reporting.

Potential information includes:

-   Programme and initiative details.
-   Programme budgets and allocations.
-   Funding releases and disbursements.
-   Beneficiary-group categories.
-   Grant or empowerment initiative records.
-   Implementation reports and supporting evidence.
-   Aggregate programme outcomes.
-   Beneficiary records only where collection and processing are
    authorised and necessary.

Potential beneficiary categories may include women, youth, persons with
disabilities, vulnerable children, and older persons, depending on the
programme and applicable rules.

**Possible checks:**

-   Compare programme allocations with recorded disbursements.
-   Identify possible duplicate grant or payment references.
-   Identify repeated beneficiary identifiers within an authorised
    dataset.
-   Flag missing programme reports or supporting documents.
-   Compare planned and reported programme outputs.
-   Identify unusual changes in funding or beneficiary totals.

Beneficiary information is sensitive. DIRA should minimise personal
data, restrict access, avoid publishing identifiable beneficiary lists,
and use aggregate reporting for public dashboards wherever possible. Any
duplicate-beneficiary alert must be reviewed carefully because similar
names or shared household details do not necessarily mean duplicate or
improper payments.

### 5.3 Public school capitation module

The school capitation module is intended to analyse funding information
at school and funding-period level.

Potential information includes:

-   School name and official identifier.
-   School location and relevant administrative area.
-   Funding period, such as a term or financial year.
-   Learner-enrolment aggregates used in the relevant funding process.
-   Recorded capitation allocation.
-   Disbursement information.
-   Amounts recorded by the school as received.
-   School financial reports and receipts.
-   Relevant supporting documents.

**Possible checks:**

-   Compare recorded allocations with disbursement information.
-   Compare disbursement information with school-reported receipts.
-   Identify missing receipt or reporting documentation.
-   Compare figures across documents for the same school and funding
    period.
-   Flag unusual changes in enrolment or funding figures for review.
-   Present funding information by school, county, and period where the
    data supports it.

DIRA must not assume that it has direct access to Ministry of Education
systems or school bank records. Any integration or access to restricted
information requires appropriate authorisation.

## 6. Important Financial Concepts

DIRA must model financial stages separately:

  -----------------------------------------------------------------------
  Term                                Meaning in the system
  ----------------------------------- -----------------------------------
  Allocation                          Amount assigned or approved for a
                                      programme, school, constituency, or
                                      project.

  Approval                            Formal authorisation of a proposal,
                                      budget, or funding request.

  Release                             Funds reported as released by the
                                      responsible funding body.

  Disbursement                        Funds recorded as transferred or
                                      paid to the intended recipient or
                                      implementing entity.

  Receipt                             Funds recorded as received by the
                                      recipient, supported by appropriate
                                      evidence.

  Expenditure                         Amount reported or evidenced as
                                      spent for an authorised purpose.
  -----------------------------------------------------------------------

The exact terminology may vary by programme and source document. DIRA
should retain the original wording and map it to standard internal
categories only after validation.

For a simple comparison, if a verified amount allocated is represented
by **A** and the verified amount received is represented by **R**, the
difference is:

**Difference = A − R**

This calculation is meaningful only when the records relate to the same
entity, programme, funding period, currency, and comparable funding
stage. It must account for instalments, timing differences, reversals,
corrections, and partial releases. A positive difference does not
automatically indicate wrongdoing.

## 7. Main System Users and Access Roles

The proposed roles are:

-   **National administrator:** manages system configuration, user
    access, programme categories, and national-level system oversight.
-   **Authorised oversight officer:** reviews records and reports within
    an assigned jurisdiction or mandate.
-   **NG-CDF authorised user:** manages or reviews permitted
    constituency and project information.
-   **NGAAF authorised user:** manages or reviews permitted programme
    and grant information.
-   **School administrator:** submits or reviews records for the school
    they are authorised to represent.
-   **Board of Management user:** accesses relevant school-level
    information according to assigned permissions.
-   **Auditor or investigator:** reviews permitted evidence,
    verification results, anomalies, and investigation records.
-   **Public user or parent:** accesses information explicitly
    designated for public release, such as approved aggregate or
    published records.

Role-based access control (RBAC) must ensure that a user can only view
and change information permitted by their role and organisational scope.
Public users must not be able to view confidential bank details, private
beneficiary information, children's personal data, or another
institution's restricted records.

## 8. Core Functional Modules

### 8.1 Authentication and access control

-   Secure user registration and login for approved users.
-   Role and permission management.
-   Password security and session management.
-   Optional multi-factor authentication for privileged accounts.
-   Access restrictions by programme, institution, county, constituency,
    or school.
-   Audit logging for sensitive actions.

### 8.2 Administrative and geographic management

-   Manage counties and relevant administrative areas.
-   Manage constituencies.
-   Manage schools and their identifiers.
-   Manage funding programmes and funding periods.
-   Link users to authorised organisations or institutions.

### 8.3 Funding and financial records

-   Record or import allocations.
-   Record approvals, releases, disbursements, receipts, and expenditure
    separately.
-   Attach supporting evidence to financial entries.
-   Track the source and verification status of every record.
-   Support corrections through version history rather than silently
    overwriting records.

### 8.4 NG-CDF project management

-   Register projects.
-   Record project budgets and approved amounts.
-   Track releases and reported expenditure.
-   Record milestones and progress reports.
-   Attach completion reports and supporting documents.
-   Flag missing or inconsistent project information.

### 8.5 NGAAF programme and grant management

-   Register programmes and initiatives.
-   Record programme budgets and disbursement information.
-   Manage authorised grant and beneficiary records.
-   Support aggregate beneficiary reporting.
-   Flag possible duplicate or inconsistent records for human review.
-   Protect personal and sensitive beneficiary information.

### 8.6 School capitation management

-   Register schools and funding periods.
-   Record relevant enrolment aggregates.
-   Store allocation, disbursement, and receipt records.
-   Upload supporting school reports and receipts.
-   Compare funding information across periods and documents.

### 8.7 Document management

-   Upload PDF documents and supported image formats.
-   Store original documents securely.
-   Classify documents by programme, institution, type, and funding
    period.
-   Track processing status.
-   Preserve page references and document provenance.
-   Allow authorised users to review extracted values.

### 8.8 Financial verification

-   Compare records across financial stages.
-   Check that records refer to the same entity and period.
-   Identify missing information and conflicting amounts.
-   Detect possible duplicate transaction records.
-   Produce a verification result with supporting evidence.
-   Route uncertain cases to an authorised reviewer.

### 8.9 Anomaly and investigation management

-   Display potential anomalies and their reasons.
-   Assign alerts for review.
-   Record reviewer comments and decisions.
-   Track whether an alert is unresolved, explained, corrected, or
    escalated.
-   Maintain a traceable history of all investigation actions.

### 8.10 AI assistant and reporting

-   Answer natural-language questions about accessible records.
-   Explain funding differences in plain language.
-   Summarise selected documents.
-   Generate reports using retrieved and authorised evidence.
-   Cite the documents or records used in each answer.
-   State when the available evidence is incomplete or insufficient.

## 9. Artificial Intelligence Capabilities

DIRA's AI functionality should be implemented as several specialised
capabilities. A language model should not be responsible for every task.
Financial calculations and rule-based checks should use deterministic
application logic.

### 9.1 Intelligent document processing

**Purpose:** Convert financial documents into structured, reviewable
information.

Proposed process:

1.  An authorised user uploads a document.
2.  The system stores the original file and records its metadata.
3.  The system determines whether the PDF contains selectable text or
    scanned pages.
4.  Digital text is extracted using a PDF text-extraction library.
5.  Scanned pages are processed using optical character recognition
    (OCR).
6.  Document classification identifies the likely document type.
7.  Information extraction identifies relevant fields such as entity,
    period, amount, date, reference number, and document type.
8.  Extracted data is validated against expected field formats and
    domain rules.
9.  The system records confidence scores and source-page references.
10. An authorised reviewer confirms or corrects important financial
    values before they become verified records.

Potential tools:

-   **PyMuPDF:** extract text and metadata from digital PDFs.
-   **Tesseract OCR:** recognise text in scanned documents.
-   **Python:** document-processing pipeline.
-   **Pydantic:** validate extracted structured data.
-   **LLM-based extraction:** assist with interpreting irregular
    document layouts, subject to validation.

Illustrative extracted record:

``` json
{
  "entity_type": "school",
  "entity_reference": "SCH-001",
  "funding_period": "2026-Term-2",
  "document_type": "allocation_statement",
  "amount": 500000,
  "currency": "KES",
  "source_page": 2,
  "extraction_confidence": 0.96,
  "verification_status": "pending_human_review"
}
```

The example is synthetic and does not represent an actual school or
payment.

### 9.2 Financial verification engine

**Purpose:** Compare information from different records and identify
inconsistencies.

This should primarily use deterministic rules and database queries.

Possible checks:

-   Allocation-to-release comparison.
-   Release-to-disbursement comparison.
-   Disbursement-to-receipt comparison.
-   Receipt-to-expenditure comparison where comparable records exist.
-   Duplicate transaction-reference checks.
-   Funding-period consistency checks.
-   Currency and amount validation.
-   Entity identity matching.
-   Missing-document checks.
-   Cross-document amount and date comparison.

The system should explain each result. For example:

> The submitted receipt records KES X for the specified school and
> funding period, while the matched disbursement record shows KES Y. The
> difference is KES Z. The records have been flagged for review because
> the amounts do not match. This is not, by itself, evidence of
> misappropriation.

All amounts in a real report must be retrieved from the actual records,
not invented by the AI assistant.

### 9.3 Machine-learning anomaly detection

**Purpose:** Identify records or patterns that differ significantly from
comparable historical or peer records.

Possible initial model:

-   **Isolation Forest** from Scikit-learn for unsupervised anomaly
    detection.

Other approaches may include statistical outlier checks or Local Outlier
Factor where suitable.

Potential features vary by domain:

  -----------------------------------------------------------------------
  Domain                              Example features
  ----------------------------------- -----------------------------------
  NG-CDF                              Project budget, disbursement
                                      pattern, reported expenditure,
                                      project duration, missing reports,
                                      milestone status.

  NGAAF                               Programme allocation, grant
                                      amounts, payment frequency,
                                      repeated references, aggregate
                                      beneficiary counts, missing
                                      reports.

  Capitation                          Enrolment aggregates, funding
                                      period, allocation amount, recorded
                                      receipt, historical funding
                                      changes.
  -----------------------------------------------------------------------

The model should return an anomaly score or review priority, together
with the features that contributed to the alert where possible.

Important limitations:

-   An anomaly is not proof of fraud or corruption.
-   A model may flag legitimate differences caused by timing, local
    conditions, corrections, or data errors.
-   Model quality depends on representative, sufficiently complete data.
-   If there is not enough historical data, start with transparent
    rule-based checks rather than claiming that a trained model is
    reliable.
-   Human review is required before any adverse conclusion or
    escalation.

### 9.4 Conversational AI using Retrieval-Augmented Generation (RAG)

**Purpose:** Let users ask questions in ordinary language and receive
answers grounded in records they are allowed to access.

Example questions:

-   "What funding records are available for this school for the selected
    term?"
-   "Compare the allocation and recorded receipt for this project."
-   "Which projects have missing completion reports?"
-   "Summarise the available NGAAF programme disbursement records."
-   "Why has this funding record been flagged for review?"

Proposed process:

1.  Receive the user's question.
2.  Identify the relevant programme, entity, and period.
3.  Authenticate the user and check their permissions.
4.  Retrieve relevant structured records from PostgreSQL.
5.  Retrieve relevant document passages from the vector index.
6.  Provide the retrieved evidence to the language model.
7.  Generate a concise answer based only on the supplied evidence.
8.  Include references to the records or source documents.
9.  Explain uncertainty or missing information.
10. Store the interaction according to the system's privacy and
    retention policy.

Possible technologies:

-   PostgreSQL for structured records.
-   pgvector for document embeddings and semantic retrieval.
-   LangChain or LlamaIndex for retrieval orchestration.
-   A hosted or appropriately deployed language model.

**Critical rule:** The assistant must not invent amounts, claim that
funds were received without evidence, or present a potential anomaly as
a proven offence. If evidence is missing, it should say that it cannot
establish the answer from the available records.

### 9.5 Predictive analytics

Predictive analytics may be used to study historical trends and estimate
future funding patterns where the data is sufficiently complete and
suitable.

Possible applications:

-   Trend analysis of allocations and disbursements.
-   Historical comparisons between funding periods.
-   Forecasting expected funding patterns for planning purposes.
-   Identifying periods where reporting or disbursement delays have
    historically occurred.

Predictive outputs must be labelled as estimates, not confirmed future
events. The project should only implement forecasting if sufficient
historical data is available. Forecast performance can be evaluated
using suitable measures such as Mean Absolute Error (MAE) or Root Mean
Squared Error (RMSE).

## 10. Proposed Technical Architecture

A practical initial architecture is a **modular monolith** for the main
application, supported by a separate Python AI service. This avoids the
operational complexity of many microservices while keeping AI processing
in a suitable environment.

### 10.1 Presentation layer

**Technology:** React, TypeScript, Tailwind CSS.

Interfaces may include:

-   Public information dashboard.
-   National overview dashboard.
-   County and constituency views.
-   NG-CDF project dashboard.
-   NGAAF programme dashboard.
-   School capitation dashboard.
-   Document upload and review interface.
-   Anomaly and investigation interface.
-   Conversational AI interface.
-   Report generation interface.

### 10.2 Backend application layer

**Technology:** NestJS, TypeScript, REST API.

Suggested modules:

-   AuthModule
-   UsersModule
-   RolesModule
-   PermissionsModule
-   CountiesModule
-   ConstituenciesModule
-   SchoolsModule
-   FundingProgrammesModule
-   FundingPeriodsModule
-   AllocationsModule
-   DisbursementsModule
-   ReceiptsModule
-   ExpendituresModule
-   NG-CDFModule
-   NGAAFModule
-   CapitationModule
-   DocumentsModule
-   VerificationModule
-   AnomaliesModule
-   InvestigationsModule
-   AIChatModule
-   ReportsModule
-   NotificationsModule
-   AuditLogsModule

### 10.3 AI service layer

**Technology:** Python and FastAPI.

Potential service components:

-   PDF text extraction.
-   OCR processing.
-   Document classification.
-   Structured information extraction.
-   Field validation.
-   Anomaly detection.
-   Embedding generation and retrieval.
-   RAG response generation.
-   Optional predictive analytics.

NestJS remains responsible for application permissions and business
workflows. The AI service should not independently bypass the main
application's authorisation rules.

### 10.4 Data layer

-   **PostgreSQL:** users, organisations, funding records, verification
    results, and audit data.
-   **pgvector:** vector embeddings for document retrieval.
-   **Object storage:** original PDFs, images, and generated files.
-   **Redis and BullMQ:** background processing jobs and queues.

### 10.5 Infrastructure layer

-   Docker for consistent deployment.
-   Secure environment configuration and secret management.
-   Scheduled backups and recovery procedures.
-   Application and job monitoring.
-   Centralised error logging.
-   HTTPS and secure network communication.

## 11. High-Level Data Flow

``` text
Authorised User
      |
      v
React Frontend
      |
      v
NestJS Backend
      |
      +------ Authentication and RBAC
      |
      +------ Funding and Domain Modules
      |
      +------ Document Upload
                    |
                    v
             Secure File Storage
                    |
                    v
             Background Job Queue
                    |
                    v
              Python AI Service
                    |
          +---------+----------+
          |         |          |
         OCR    Extraction  Classification
          |         |          |
          +---------+----------+
                    |
                    v
          Validation and Human Review
                    |
                    v
              PostgreSQL
                    |
          +---------+----------+
          |                    |
  Financial Verification   Anomaly Detection
          |                    |
          +---------+----------+
                    |
                    v
        Evidence and Authorised Retrieval
                    |
                    v
             RAG AI Assistant
                    |
                    v
       Evidence-Based Answer and Reports
```

## 12. Proposed Database Design

The database should use shared tables for common concepts and
domain-specific tables for funding structures.

### 12.1 Shared tables

  -----------------------------------------------------------------------
  Table                               Purpose
  ----------------------------------- -----------------------------------
  users                               User account information.

  roles                               Defined system roles.

  permissions                         Individual access permissions.

  user_roles                          User-to-role assignments.

  counties                            County reference information.

  constituencies                      Constituency reference information.

  schools                             School identity and administrative
                                      information.

  organisations                       Institutions and participating
                                      entities.

  funding_programmes                  NG-CDF, NGAAF, and capitation
                                      programme definitions.

  funding_periods                     Terms, financial years, or other
                                      programme periods.

  allocations                         Approved or recorded allocations.

  disbursements                       Recorded releases or transfers.

  receipts                            Recipient-reported or evidenced
                                      receipts.

  expenditures                        Recorded expenditure entries.

  documents                           Uploaded document metadata and
                                      provenance.

  document_extractions                Extracted fields and confidence
                                      values.

  verifications                       Financial and document verification
                                      results.

  anomalies                           Potential unusual patterns and
                                      their explanations.

  investigations                      Review assignments, findings, and
                                      actions.

  notifications                       System alerts and messages.

  audit_logs                          Traceable record of sensitive
                                      actions.

  chat_sessions                       AI assistant conversation sessions.

  chat_messages                       Questions and responses, subject to
                                      retention rules.

  reports                             Generated accountability reports.
  -----------------------------------------------------------------------

### 12.2 NG-CDF-specific tables

Potential tables:

-   ngcdf_projects
-   ngcdf_project_budgets
-   ngcdf_project_milestones
-   ngcdf_project_reports
-   ngcdf_project_committees
-   ngcdf_bursary_awards (only if within the approved project scope and
    authorised data is available)

### 12.3 NGAAF-specific tables

Potential tables:

-   ngaaf_programmes
-   ngaaf_beneficiary_groups
-   ngaaf_beneficiaries (restricted personal data)
-   ngaaf_grants
-   ngaaf_programme_reports

### 12.4 Capitation-specific tables

Potential tables:

-   school_enrolment_summaries
-   capitation_allocations
-   capitation_disbursements
-   capitation_receipts
-   capitation_reports

### 12.5 Data integrity principles

-   Use stable identifiers for schools, projects, programmes, and
    funding periods.
-   Store currency explicitly.
-   Store dates and reporting periods consistently.
-   Keep source document references for extracted or imported data.
-   Record whether a value is official, document-extracted,
    institution-submitted, or otherwise unverified.
-   Keep corrections traceable with user, timestamp, reason, and
    previous value.
-   Avoid storing unnecessary personal information.
-   Do not silently overwrite financial records.

## 13. Suggested API Design

Illustrative REST endpoints:

### Authentication and users

``` text
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
GET    /api/users
POST   /api/users
GET    /api/roles
```

### Geographic and institutional records

``` text
GET    /api/counties
GET    /api/constituencies
GET    /api/schools
POST   /api/schools
GET    /api/organisations
```

### Funding records

``` text
GET    /api/funding-programmes
GET    /api/funding-periods
POST   /api/allocations
GET    /api/allocations
POST   /api/disbursements
GET    /api/disbursements
POST   /api/receipts
GET    /api/receipts
POST   /api/expenditures
GET    /api/expenditures
```

### Domain modules

``` text
POST   /api/ngcdf/projects
GET    /api/ngcdf/projects
GET    /api/ngcdf/projects/:id
POST   /api/ngaaf/programmes
GET    /api/ngaaf/programmes
GET    /api/capitation/schools/:schoolId
```

### Documents and AI

``` text
POST   /api/documents/upload
GET    /api/documents/:id
POST   /api/documents/:id/process
GET    /api/documents/:id/extractions
POST   /api/documents/:id/confirm-extraction
POST   /api/ai/chat
POST   /api/verification/run
GET    /api/anomalies
POST   /api/anomalies/:id/review
```

### Reports and investigations

``` text
GET    /api/reports/funding
POST   /api/reports/generate
POST   /api/investigations
GET    /api/investigations/:id
POST   /api/investigations/:id/notes
```

These endpoints are a starting design and should be refined after
requirements analysis. Long-running OCR and AI jobs should normally
return a job identifier and processing status rather than keeping an
HTTP request open.

## 14. Data Sources and Data Acquisition Strategy

DIRA's usefulness depends on the quality, authenticity, and lawful
availability of its data.

Potential data categories include:

1.  Officially published government reports and datasets.
2.  Financial statements and supporting documents provided by authorised
    institutions.
3.  School, project, or programme reports submitted by authorised users.
4.  Publicly available project and programme information.
5.  Synthetic or anonymised data used during development and testing.

Every record should have a source classification, for example:

-   Official published source.
-   Authorised institution submission.
-   Extracted from a supplied document.
-   Independently verified.
-   Pending verification.
-   Synthetic test data.

Do not assume that government systems provide public APIs or that DIRA
can connect directly to internal databases. Any direct integration,
restricted document access, or personal-data processing requires
appropriate permission and governance arrangements.

### Development data strategy

A feasible prototype can begin with synthetic records and sample
documents created for testing. These can demonstrate document
extraction, reconciliation, anomaly alerts, dashboards, and RAG
responses without exposing real personal or financial data.

For meaningful final evaluation, use authentic and authorised records
where possible. If such data cannot be obtained, clearly state the
limitation and evaluate the system using controlled test cases. Do not
present synthetic results as actual findings about Kenyan public funds.

## 15. Security, Privacy, and Responsible AI

DIRA may process financial information, institutional records, and
potentially sensitive personal data. Privacy and security must be part
of the design from the beginning.

Recommended controls:

-   Role-based access control.
-   Strong authentication and secure password handling.
-   Multi-factor authentication for privileged users where feasible.
-   Encryption in transit and appropriate encryption at rest.
-   Least-privilege access to files and records.
-   Secure document storage and access logging.
-   Data minimisation.
-   Defined retention and deletion policies.
-   Backups and recovery testing.
-   Protection against common web application vulnerabilities.
-   Audit logs for record changes, exports, and sensitive access.
-   Privacy notices and clear explanations of data use.
-   Human review of important AI-generated flags and extracted financial
    values.

The project should consider the Kenya Data Protection Act, 2019, and
applicable guidance from the Office of the Data Protection Commissioner.
A data protection impact assessment may be required depending on the
nature and scale of processing. Processing information about children or
identifiable beneficiaries requires particular care.

### Responsible AI principles

-   AI outputs should be explainable and traceable to evidence.
-   The system should communicate uncertainty.
-   Anomaly scores must not be described as proof of corruption.
-   The assistant must not generate unsupported financial figures.
-   Access controls must apply to AI retrieval as well as ordinary API
    endpoints.
-   Human reviewers must be able to correct extraction errors.
-   Model performance and limitations should be documented.
-   Sensitive personal data should not be sent to an external AI
    provider unless the processing is authorised and appropriately
    protected.

## 16. Testing and Evaluation

Evaluation should measure whether the system performs its intended tasks
accurately and safely.

### 16.1 Functional testing

Test:

-   User authentication.
-   Role and permission restrictions.
-   Creation and retrieval of funding records.
-   Document upload and classification.
-   Financial comparison rules.
-   Anomaly review workflows.
-   AI question answering.
-   Report generation.
-   Audit logging.

### 16.2 Document extraction evaluation

Use a labelled test set of sample documents. Compare extracted fields
with manually verified ground truth.

Possible metrics:

-   Field-level precision.
-   Field-level recall.
-   Field-level F1-score.
-   Exact-match accuracy for key financial fields.
-   OCR character or word error rate where appropriate.

Report results separately for digital PDFs and scanned documents because
their extraction challenges differ.

### 16.3 Financial verification evaluation

Create test cases containing:

-   Matching records.
-   Partial disbursements.
-   Multiple instalments.
-   Missing receipts.
-   Duplicate references.
-   Different reporting periods.
-   Reversals and corrected entries.
-   Currency or entity mismatches.

Measure whether the verification engine returns the expected result for
each case.

### 16.4 Anomaly detection evaluation

Where labelled examples exist, evaluate precision, recall, F1-score, and
false-positive rate. If the model is unsupervised and there are no
reliable labels, use expert review of sampled alerts and clearly explain
the limits of the evaluation.

### 16.5 AI assistant evaluation

Evaluate:

-   Factual correctness against source records.
-   Whether answers cite relevant evidence.
-   Whether the assistant abstains when evidence is insufficient.
-   Whether it respects user permissions.
-   Whether it avoids unsupported accusations.
-   Whether numerical answers match database calculations.

### 16.6 Usability, reliability, and security

Use user testing and structured feedback to assess ease of use. Test
error handling, recovery, performance under expected loads, and
access-control boundaries. Security testing should include unauthorised
access attempts and checks that private documents cannot be retrieved by
public users.

## 17. Development Methodology

An iterative Agile approach is suitable because the requirements, data
availability, and AI evaluation criteria may evolve during development.

Suggested stages:

1.  Requirements gathering and stakeholder analysis.
2.  Architecture and database design.
3.  Core application and access control.
4.  Funding-domain modules.
5.  Document upload and extraction.
6.  Human verification workflow.
7.  Financial reconciliation engine.
8.  Anomaly detection.
9.  RAG conversational assistant.
10. Dashboards and reporting.
11. Testing, evaluation, and refinement.
12. Deployment and documentation.

Each iteration should produce a testable increment. Stakeholder feedback
should be incorporated before expanding functionality.

## 18. Suggested Implementation Schedule

A 16-week plan is an indicative prototype schedule, not a guarantee of
national deployment.

  -----------------------------------------------------------------------
  Period                              Main activities
  ----------------------------------- -----------------------------------
  Weeks 1--2                          Requirements, stakeholder analysis,
                                      data-access assessment,
                                      architecture, and wireframes.

  Weeks 3--5                          NestJS backend, React frontend,
                                      database, authentication, and RBAC.

  Weeks 6--7                          Funding-domain modules, document
                                      upload, OCR, extraction, and review
                                      workflow.

  Weeks 8--9                          Financial verification and
                                      reconciliation rules.

  Weeks 10--11                        Anomaly detection and investigation
                                      workflow.

  Weeks 12--13                        RAG chatbot and evidence-linked
                                      responses.

  Week 14                             Predictive analytics if adequate
                                      historical data is available.

  Weeks 15--16                        Integration testing, security
                                      checks, evaluation, deployment, and
                                      documentation.
  -----------------------------------------------------------------------

If the project is being completed as an academic prototype, prioritise a
well-tested end-to-end workflow over attempting to implement every
national-scale feature at production depth.

## 19. Recommended Technology Stack

DIRA will use **React.js for the frontend, NestJS for the main backend, and Python with FastAPI for AI and machine-learning services**. PostgreSQL will be the primary database. This architecture keeps the main business application strongly structured in TypeScript while allowing the AI components to use Python's document-processing and machine-learning ecosystem.

### 19.1 Frontend stack

| Technology | Purpose |
|---|---|
| React.js | Build dashboards, forms, document review screens, reports, and the AI chat interface. |
| TypeScript | Add static typing and improve maintainability of frontend code. |
| Vite | Frontend development server and build tooling. |
| Tailwind CSS | Responsive styling and layout. |
| shadcn/ui | Reusable accessible interface components. |
| TanStack Router or React Router | Client-side navigation and protected routes. |
| TanStack Query | API requests, caching, loading states, and server-state synchronisation. |
| Zustand | Lightweight client-side state management where shared state is needed. |
| Recharts | Funding charts, trends, and dashboard visualisations. |

### 19.2 Main backend stack

| Technology | Purpose |
|---|---|
| NestJS | Main backend framework for application modules, business rules, and REST APIs. |
| TypeScript | Main backend programming language. |
| Node.js | Runtime for the NestJS application. |
| REST API | Communication interface between React and NestJS, and between NestJS and the AI service. |
| Swagger / OpenAPI | API documentation and endpoint testing. |
| Passport.js | Authentication strategies within NestJS. |
| JWT | Secure token-based authentication. |
| NestJS Guards and RBAC | Enforce role-, permission-, and organisation-based access. |
| Prisma ORM | Database queries, schema management, and migrations. TypeORM is an alternative, but select one ORM for the project rather than mixing both. |
| class-validator and class-transformer | Validate and transform incoming API request data. |

NestJS will own the main business workflows: users, roles, counties, constituencies, schools, funding programmes, allocations, disbursements, receipts, expenditures, NG-CDF projects, NGAAF programmes, capitation records, document metadata, verification workflows, investigations, notifications, and audit logs.

### 19.3 Database and search stack

| Technology | Purpose |
|---|---|
| PostgreSQL | Primary relational database for users, institutions, funding records, projects, grants, verification results, and audit history. |
| Prisma | Type-safe database access and schema migrations from NestJS. |
| pgvector | Store and search vector embeddings for document passages used by RAG. |
| Redis | Caching and coordination of background processing. |

PostgreSQL remains the source of truth for structured financial records. Vector search supports document retrieval but must not replace exact database queries for financial calculations.

### 19.4 AI and machine-learning service stack

The AI capabilities will run as a separate Python service, exposed to NestJS through authenticated internal API endpoints.

| Technology | Purpose |
|---|---|
| Python | Main language for AI, data processing, OCR orchestration, and ML. |
| FastAPI | Expose AI functionality as internal HTTP APIs. |
| PyMuPDF | Extract text and metadata from digital PDF documents. |
| Tesseract OCR | Recognise text in scanned documents and images. |
| OpenCV | Preprocess document images where needed to improve OCR. |
| Pydantic | Validate structured information extracted from documents. |
| Pandas | Clean, transform, and analyse financial datasets. |
| NumPy | Numerical and statistical operations. |
| Scikit-learn | Initial anomaly-detection models and model evaluation. Isolation Forest may be tested where suitable data is available. |
| Sentence Transformers | Generate embeddings for document passages. |
| pgvector | Retrieve semantically relevant document passages. |
| LangChain or LlamaIndex | Orchestrate retrieval-augmented generation workflows. Choose one initially. |
| Hosted or self-hosted LLM | Generate natural-language explanations from retrieved evidence. |

The AI service may expose operations such as document classification, OCR, structured extraction, embedding generation, anomaly scoring, and RAG answer generation. It must not bypass NestJS authorisation. NestJS should authenticate the user and establish which records the user may access before requesting an AI response.

### 19.5 Background processing and file storage

| Technology | Purpose |
|---|---|
| Redis | Queue coordination and temporary job state. |
| BullMQ | Run long-running OCR, extraction, embedding, and report-generation jobs outside normal HTTP request cycles. |
| S3-compatible object storage | Store original uploaded PDFs, images, and generated reports. |

For example, when a user uploads a PDF, NestJS stores its metadata and original file, queues a processing job, and returns a job identifier. A worker sends the document to the Python AI service. The frontend can then display processing status and extracted fields for human review.

### 19.6 Testing stack

| Technology | Purpose |
|---|---|
| Jest | Unit and integration testing for NestJS. |
| Supertest | Test NestJS HTTP endpoints. |
| Vitest | Unit testing for React components and frontend logic. |
| React Testing Library | Test frontend behaviour from the user's perspective. |
| Pytest | Test Python document-processing and AI services. |
| Playwright | End-to-end testing of complete user workflows in a browser. |

### 19.7 DevOps, deployment, and monitoring

| Technology | Purpose |
|---|---|
| Git | Version control. |
| GitHub | Source-code hosting and collaboration. |
| GitHub Actions | Automated testing and CI/CD workflows. |
| Docker | Package the React web server, NestJS API, Python AI service, and supporting services consistently. |
| Nginx | Reverse proxy and web-server configuration where required. |
| OpenTelemetry | Collect traces and application telemetry. |
| Centralised logging and error monitoring | Diagnose failures in the API, workers, and AI service. |

### 19.8 Recommended architecture using these technologies

```text
React.js + TypeScript + Tailwind CSS
              |
              | HTTPS / REST API
              v
NestJS + TypeScript
  |           |             |
  |           |             +---- Redis + BullMQ workers
  |           |                         |
  |           v                         v
  |      PostgreSQL                Python + FastAPI
  |      + pgvector                |   OCR / PDF extraction
  |                                |   Document intelligence
  |                                |   Scikit-learn models
  |                                |   RAG / LLM integration
  |                                v
  +--------------------------> Validated AI results
              |
              v
      S3-compatible file storage
```

### 19.9 Technology selection notes

- Use **NestJS + TypeScript** for the main backend rather than building the entire application in Python.
- Use **React.js + TypeScript** for the web frontend.
- Use **Python + FastAPI** for AI workloads because OCR, data science, and ML libraries are strongest in the Python ecosystem.
- Use **PostgreSQL** as the authoritative store for structured funding information.
- Use **pgvector** for semantic retrieval of document passages, not as a substitute for financial database queries.
- Use **BullMQ and Redis** for lengthy document-processing tasks so API requests remain responsive.
- Start with a modular NestJS application and one AI service. Avoid unnecessary microservices in the first prototype.
- Choose either Prisma or TypeORM, and either LangChain or LlamaIndex, at the start of implementation to avoid needless complexity.
- Select hosting and an LLM provider only after reviewing cost, availability, data residency, privacy, and the sensitivity of the information being processed.

## 20. National Vision and Practical Pilot

DIRA has a national-level vision covering Kenya, but a national vision
does not mean that the first version can immediately collect or verify
records from all 47 counties.

A responsible rollout could follow these stages:

### Stage 1: Prototype

-   Build the core platform.
-   Use synthetic, public, anonymised, or otherwise authorised data.
-   Demonstrate the three domain modules.
-   Test document processing, financial checks, anomaly alerts, and
    evidence-based Q&A.

### Stage 2: Controlled pilot

-   Work with selected schools, constituencies, and relevant programmes.
-   Obtain permissions and agree on data-sharing arrangements.
-   Validate the system against real workflows.
-   Collect feedback from authorised users.

### Stage 3: Expanded deployment

-   Add more participating institutions and counties.
-   Improve data quality and integration processes.
-   Strengthen support, governance, and operational monitoring.

### Stage 4: National-scale operation

-   Expand only when institutional authorisation, data governance,
    technical capacity, funding, and support arrangements are in place.

## 21. Key Risks and Mitigation

  -----------------------------------------------------------------------
  Risk                    Potential effect        Mitigation
  ----------------------- ----------------------- -----------------------
  Limited access to       Incomplete prototype or Start with authorised,
  official records        evaluation data.        public, synthetic, or
                                                  anonymised datasets;
                                                  seek formal access.

  Poor document quality   OCR and extraction      Preserve originals,
                          errors.                 show confidence,
                                                  validate fields, and
                                                  require human review.

  Inconsistent            Incorrect record        Use stable identifiers
  identifiers             matching.               and controlled matching
                                                  workflows.

  False-positive anomaly  Unnecessary             Explain alerts, tune
  alerts                  investigations or       thresholds, and require
                          reputational harm.      human review.

  AI hallucinations       Incorrect explanations  Use RAG, deterministic
                          or financial claims.    calculations,
                                                  citations, and
                                                  abstention rules.

  Privacy breach          Exposure of personal or Minimise data, enforce
                          financial data.         RBAC, encrypt, log
                                                  access, and apply
                                                  retention rules.

  Scope too large         Incomplete              Deliver an end-to-end
                          implementation.         prototype and
                                                  prioritise core
                                                  workflows.

  Dependence on external  Cost, availability, or  Assess providers,
  AI services             data-governance         control what data is
                          concerns.               sent, and design
                                                  replaceable AI
                                                  components.
  -----------------------------------------------------------------------

## 22. Recommended Prototype Boundary

The complete national vision is broad. For a credible first
implementation, the prototype should demonstrate one end-to-end workflow
for each funding domain, while keeping advanced features proportional to
available data.

A practical prototype could include:

1.  User authentication and role-based access.
2.  Basic national, county, constituency, and school reference data.
3.  NG-CDF project funding records.
4.  NGAAF programme and grant records, with synthetic or anonymised
    beneficiary examples.
5.  School capitation records for selected funding periods.
6.  PDF upload and OCR/extraction.
7.  Human review of extracted financial fields.
8.  Allocation, disbursement, receipt, and expenditure comparisons.
9.  Rule-based discrepancy and duplicate checks.
10. A limited anomaly-detection model where suitable test data exists.
11. A RAG chatbot that answers from authorised records and cites its
    evidence.
12. Basic dashboards, reports, and audit logs.

Predictive analytics and national-scale integrations should be treated
as conditional extensions rather than mandatory claims if appropriate
historical data or permissions are unavailable.

## 23. Expected Outputs

At the end of the prototype, expected deliverables may include:

-   A web-based DIRA application.
-   Secure authentication and role-based access.
-   Separate NG-CDF, NGAAF, and school capitation modules.
-   A structured public-funding database.
-   A document upload and processing workflow.
-   OCR and structured information extraction.
-   A financial verification engine.
-   An anomaly-review dashboard.
-   An evidence-based conversational AI assistant.
-   Basic reporting and visualisation.
-   Audit logs and access controls.
-   Testing and evaluation documentation.
-   User and technical documentation.

## 24. Expected Benefits

If implemented with reliable data and appropriate governance, DIRA may:

-   Make relevant public funding information easier to organise and
    analyse.
-   Reduce manual effort in reviewing large document collections.
-   Help identify missing, inconsistent, or unusual records for
    follow-up.
-   Improve the traceability of financial comparisons.
-   Help authorised stakeholders understand funding information.
-   Provide more accessible explanations through natural-language
    questions.
-   Support evidence-based oversight and public accountability.

These are expected benefits, not guaranteed outcomes. Their achievement
depends on data access, data quality, institutional participation,
system accuracy, and responsible use.

## 25. Important Design Principles

1.  **Evidence first:** Every important result should link to the
    underlying record or document.
2.  **No unsupported accusations:** A discrepancy or anomaly is a reason
    to review, not proof of corruption.
3.  **Separate funding stages:** Allocation, approval, release,
    disbursement, receipt, and expenditure must remain distinct.
4.  **Human oversight:** People must review important extracted values
    and consequential alerts.
5.  **Privacy by design:** Personal and sensitive information must be
    minimised and protected.
6.  **Domain-specific logic:** NG-CDF, NGAAF, and capitation require
    different verification rules.
7.  **Transparent data status:** Clearly label official, submitted,
    extracted, verified, unverified, and synthetic information.
8.  **Permission-aware AI:** The chatbot must never retrieve or reveal
    information the user is not authorised to access.
9.  **Realistic scope:** Build and evaluate a feasible prototype before
    claiming national coverage.
10. **Traceable corrections:** Preserve a history of changes to
    important records.

## 26. Conclusion

DIRA is proposed as an AI-powered public funds transparency and
accountability platform for Kenya, initially covering NG-CDF, NGAAF, and
public school capitation. Its central capability is the combination of
structured funding records, intelligent document processing,
deterministic financial verification, machine-learning-based anomaly
detection, and a conversational AI assistant grounded in authorised
evidence.

The most important technical and governance requirement is that DIRA
must distinguish between what a document states, what has been
independently verified, what the system has calculated, and what remains
uncertain. With appropriate data access, careful privacy controls, human
review, and a clearly bounded prototype, DIRA can demonstrate how AI can
support the analysis and understanding of public funding information
without replacing official oversight or making unsupported allegations.

------------------------------------------------------------------------

## Appendix A: Key Abbreviations

  Abbreviation   Meaning
  -------------- -----------------------------------------------------
  AI             Artificial Intelligence
  API            Application Programming Interface
  CDF            Constituencies Development Fund
  DIRA           Project name
  FastAPI        Python web framework for APIs
  F1-score       Harmonic mean of precision and recall
  LLM            Large Language Model
  MAE            Mean Absolute Error
  ML             Machine Learning
  NGAAF          National Government Affirmative Action Fund
  NG-CDF         National Government Constituencies Development Fund
  OCR            Optical Character Recognition
  PDF            Portable Document Format
  pgvector       PostgreSQL extension for vector similarity search
  RBAC           Role-Based Access Control
  RAG            Retrieval-Augmented Generation
  RMSE           Root Mean Squared Error
  REST           Representational State Transfer
  UI             User Interface

## Appendix B: Suggested Initial Development Order

1.  Create the NestJS project and PostgreSQL database.
2.  Implement users, roles, permissions, and audit logging.
3.  Create shared geographic, institution, programme, and funding-period
    records.
4.  Implement the three funding-domain modules.
5.  Implement document upload and secure storage.
6.  Build the Python document-processing service.
7.  Add extraction review and approval.
8.  Implement deterministic financial verification rules.
9.  Add anomaly detection only after preparing suitable test data.
10. Add permission-aware RAG retrieval and evidence-linked answers.
11. Build dashboards and reports.
12. Conduct functional, data-quality, AI, usability, privacy, and
    security evaluation.
