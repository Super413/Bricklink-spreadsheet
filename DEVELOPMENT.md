Lego BrickLink Data Automation Tool

Development & Technical Specification

1. Project Overview

This project is a cross-platform desktop tool that automates retrieving LEGO set market data from BrickLink and inserting the results into a Google Spreadsheet.

Primary workflow:

User provides a Google Sheet containing LEGO set numbers.

Application reads set numbers from the sheet.

Application searches BrickLink for each set.

Application extracts relevant pricing data (example: average price over last 6 months).

Application writes the results back into the spreadsheet.

The tool must be:

Easy to use for non-technical users

Cross-platform (macOS and Windows)

Visually trustworthy and professional

Reliable and maintainable

Extensible for future data fields

2. Goals
Primary Goals

Automate BrickLink price lookup for LEGO sets

Integrate seamlessly with Google Sheets

Provide a clean GUI interface

Require minimal configuration from users

Secondary Goals

Support batch processing of many sets

Allow configurable output columns

Provide logs and error reporting

Avoid behavior that appears malicious or suspicious

3. Non-Goals (for v1)

Mobile support

Cloud hosting

User accounts or authentication system

Advanced analytics or dashboards

4. Target Users

LEGO collectors

BrickLink sellers

Inventory managers

Hobbyists with spreadsheets of set numbers

Technical skill level: beginner to intermediate.

5. Functional Requirements
5.1 Spreadsheet Input

The system must:

Connect to a Google Spreadsheet via API

Read a column containing LEGO set numbers

Allow the user to select:

Spreadsheet

Worksheet tab

Column containing set numbers

Supported set number format examples:

75192

75192-1

5.2 BrickLink Data Retrieval

For each set:

The system must retrieve:

Set name

Average price (last 6 months)

Current new price

Current used price

Number of sales (optional)

Data source: BrickLink catalog and price guide pages.

Implementation options:

Preferred: Official BrickLink API (if available for required data)

Alternative: Web scraping with respectful rate limiting

5.3 Spreadsheet Output

The system must:

Write retrieved data back into the sheet

Allow configurable output columns

Avoid overwriting unrelated data

Support incremental updates

Example output columns:

| Set Number | Name | Avg 6mo Price | New Price | Used Price | Last Updated |

5.4 User Interface

The UI must include:

Google login/connect button

Spreadsheet selector

Column mapping interface

Start processing button

Progress indicator

Status log window

Error messages with clear explanations

Design requirements:

Clean

Professional

Modern

Not “hacker-looking”

Native or near-native feel

5.5 Cross-Platform Support

Must run on:

macOS

Windows

Preferred packaging:

Google app script, for use right inside google sheets.

Or single downloadable installer

No command line required for normal users

6. Technical Architecture
6.1 Recommended Stack

Strong recommendation:

Frontend / Desktop:

Electron + React
OR

Tauri + React (lighter, more modern)

Backend Logic:

Node.js / TypeScript

Reason:

Excellent Google API support

Good cross-platform tooling

Large ecosystem

Alternative option:

Python + PySide/PyQt

6.2 System Components
UI Layer

Responsibilities:

User interaction

Configuration

Progress display

Error feedback

Application Core

Responsibilities:

Workflow orchestration

Job queue

Data validation

Logging

BrickLink Service

Responsibilities:

Searching sets

Fetching pricing data

Parsing results

Rate limiting

Retry logic

Google Sheets Service

Responsibilities:

Authentication (OAuth)

Reading data

Writing results

Column mapping

7. Workflow

Main pipeline:

Load Sheet
   ↓
Extract Set Numbers
   ↓
For each Set:
    Search BrickLink
    Fetch Price Data
    Parse Results
    Write to Sheet
   ↓
Complete

8. Error Handling

Must handle:

Invalid set numbers

Missing BrickLink entries

Network failures

Google API failures

Rate limits

Partial completion

Errors must:

Be logged

Be visible to user

Not crash the app

9. Rate Limiting & Safety

To avoid appearing suspicious:

Respectful request delays (1–3 seconds between requests)

Retry with exponential backoff

User-agent identification

Optional API mode if BrickLink API is available

10. Security

Use official Google OAuth flow

Do not store credentials insecurely

Store tokens locally using OS secure storage when possible

11. Configuration

User-configurable:

Spreadsheet selection

Column mapping

Output columns

Delay between requests

Data fields to retrieve

12. Logging

Provide:

Human readable log

Error log

Optional debug mode

13. Packaging & Distribution

Preferred:

Windows: .exe installer

macOS: .dmg

Auto-update optional for v2.

14. Future Features (v2+)

Inventory value estimation

Historical charts

BrickLink store integration

Export to CSV

Multiple spreadsheet support

Scheduled automation

15. Suggested Repository Structure
/app
    /ui
    /services
        bricklinkService.ts
        googleSheetsService.ts
    /core
        processor.ts
        logger.ts
    main.ts
/package
/docs
    DEVELOPMENT.md
16. Cursor/Codex Implementation Plan

Recommended build order:

Project scaffold

Google Sheets integration

BrickLink data retrieval module

Data parsing logic

Processing pipeline

UI

Packaging

Error handling polish

17. Success Criteria

The project is successful when:

A user can install the app without technical knowledge

Connect their Google Sheet

Click a button

See pricing data populate automatically

18. Open Questions

Use BrickLink API or scraping?

Preferred UI framework?

Authentication storage approach?

Distribution method?

