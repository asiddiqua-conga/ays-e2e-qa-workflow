# Fetch qTest Test Cases from Jira Story

## Workflow Overview

Fetches all qTest test cases linked to a Jira story and saves them locally as markdown files.

Traceability chain:
Jira Story (CPQ-XXXXXX) → qTest Requirement (RQ-XXXXX) → Linked Test Cases (TC-XXXXX)

---

## Configuration

Before running, replace JIRA-TICKET-ID below with your story ID.
Use Ctrl+H in VS Code → Find: JIRA-TICKET-ID → Replace with e.g. CPQ-105480 → Replace All.

- Jira ticket ID: JIRA-TICKET-ID
- qTest project ID: 113924
- Jira base URL: https://conga-sandbox-sb3.atlassian.net

---

## Step 1: Fetch Jira Story

### Prompt

```
Use the Atlassian MCP server to fetch Jira story JIRA-TICKET-ID from:
https://conga-sandbox-sb3.atlassian.net/browse/JIRA-TICKET-ID

Do not read from any browser tab.

Return:
1. Jira ticket ID
2. Story title
3. Acceptance criteria
4. Assignee and status
5. Fix version and sprint
```

### Expected Output

1. Confirmed Jira ticket ID matching JIRA-TICKET-ID
2. Story title and acceptance criteria
3. Story metadata

---

## Step 2: Find qTest Requirement

### Prompt

```
Use the qTest MCP tool list-requirements to search project 113924
for a requirement whose name starts with JIRA-TICKET-ID.

Return:
1. Requirement ID (e.g. RQ-XXXXX)
2. Requirement internal ID
3. Requirement name
4. Number of linked test cases

If no requirement is found for JIRA-TICKET-ID, stop and report clearly.
```

### Expected Output

1. Requirement ID for JIRA-TICKET-ID
2. Internal ID
3. Requirement name
4. Linked test case count

---

## Step 3: List Linked Test Cases

### Prompt

```
Use the qTest MCP tool get-requirement to fetch requirement [REQUIREMENT-ID]
from project 113924.

List all linked test cases. For each return:
1. Test case ID (e.g. TC-XXXXX)
2. Test case name
3. Type (Manual or Automation)
4. Priority
5. Status
```

### Expected Output

Full list of test case IDs and names linked to this requirement.

---

## Step 4: Fetch Full Test Case Details

### Prompt

```
Use the qTest MCP tool get-testcase to fetch full details
for each of these test cases from project 113924:
[LIST OF TC IDs FROM STEP 3]

Call get-testcase separately for each TC ID.

For each test case return:
1. Test case ID and name
2. Type and priority and status
3. Description
4. Preconditions and data setup
5. Test steps — each step number, action, and expected result
6. Automation content
```

### Expected Output

Full details for every test case including complete step by step content.

---

## Step 5: Save Test Cases Locally

### Prompt

```
Save all test cases into folder: test-cases/JIRA-TICKET-ID/

Create one markdown file per test case named: TC-ID-testcasename.md

Each file must follow this exact structure:

# TC-ID — Test Case Name

## Metadata
- Type: Automation / Manual
- Priority: High / Medium / Low
- Status: New / In Progress / Passed / Failed

## Description
[description here]

## Preconditions / Data Setup
[preconditions here]

## Test Steps

| Step | Action | Expected Result |
|------|--------|----------------|
| 1    | ...    | ...            |

## Automation Content
[automation content or N/A]

After saving all files return:
1. Confirmed Jira story title
2. qTest requirement ID used
3. Total test cases saved
4. List of all file paths created
5. Any test cases that failed to fetch
```

### Expected Output

1. Folder test-cases/JIRA-TICKET-ID/ created
2. One markdown file per test case
3. Full summary of what was saved

---

## Complete Workflow — Single Combined Prompt

Copy this block, do Ctrl+H to replace JIRA-TICKET-ID with your story ID, paste into a fresh Copilot Chat window.

```
I need to fetch qTest test cases for Jira story JIRA-TICKET-ID and save them locally.

STEP 1 — FETCH JIRA STORY:
Use the Atlassian MCP server to fetch Jira story JIRA-TICKET-ID from:
https://conga-sandbox-sb3.atlassian.net/browse/JIRA-TICKET-ID
Do not read from any browser tab.
Confirm the ticket ID matches JIRA-TICKET-ID before continuing.
Return the story title and acceptance criteria.

STEP 2 — FIND QTEST REQUIREMENT:
Use the qTest MCP tool list-requirements to search project 113924
for a requirement whose name starts with JIRA-TICKET-ID.
Return the requirement ID, internal ID, name, and linked test case count.
If no requirement is found — stop and report clearly.

STEP 3 — LIST LINKED TEST CASES:
Use the qTest MCP tool get-requirement to fetch the requirement from Step 2.
List all linked test cases with their IDs, names, types, priorities, and statuses.

STEP 4 — FETCH FULL TEST CASE DETAILS:
Use the qTest MCP tool get-testcase to fetch full details for each test case from Step 3.
Call get-testcase separately for each TC ID — do not batch or script this.
For each test case retrieve: description, preconditions, all test steps with expected
results for each step, automation content, and status.

STEP 5 — SAVE LOCALLY:
Save all test cases into folder: test-cases/JIRA-TICKET-ID/
Create one markdown file per test case named TC-ID-testcasename.md
Each file must include: metadata, description, preconditions, test steps table
with actions and expected results, and automation content.

Return a final summary:
- Confirmed Jira story title and ticket ID
- qTest requirement ID used
- Total test cases fetched and saved
- Full list of file paths created
- Any errors or failures
```

---

## Notes

- Use Ctrl+H to replace all instances of JIRA-TICKET-ID before running
- Always open a fresh Copilot Chat window for each new story
- qTest Bearer Token is prompted automatically — paste UUID only, not the word Bearer
- Do not create .ps1 or .txt files — if the agent tries to, type "Stop. Use get-testcase MCP tool directly instead."
- If test steps show as empty — ask the agent to call get-testcase again for that specific TC ID
- Confirmed working example: CPQ-100078 → RQ-11518 → 7 test cases