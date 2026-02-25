# Google Apps Script Foundation: Export Set Numbers

This is the first implementation step for the BrickLink spreadsheet workflow.

## What this script does

- Adds a **BrickLink Tools** menu in your Google Sheet.
- Reads set numbers from a configured sheet + column.
- Cleans values and keeps only valid formats:
  - `75192`
  - `75192-1`
- Removes duplicates.
- Exports the list to a JSON file in Google Drive.

## Setup

1. Open your Google Sheet.
2. Go to **Extensions → Apps Script**.
3. Paste `Code.gs` into the Apps Script editor.
4. Update `DEFAULT_CONFIG` values if needed:
   - `sheetName`
   - `setNumberColumn`
   - `firstDataRow`
5. Save and reload the spreadsheet.

## Run

- Click **BrickLink Tools → Export set numbers (JSON)**.
- On first run, accept Apps Script permissions for Spreadsheet + Drive.

## Output format

```json
{
  "exportedAt": "2026-01-01T12:00:00.000Z",
  "spreadsheetId": "...",
  "sheetName": "Sheet1",
  "totalSetNumbers": 2,
  "setNumbers": ["75192-1", "10316"]
}
```

## Why this is the best beginner task

Task 1 creates the data pipeline entrypoint and validates input quality before API calls or write-back logic are added.
