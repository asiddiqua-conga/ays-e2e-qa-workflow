# End-to-End QA Workflow with Natural Language

## Workflow Overview

This prompt guides you through a complete 12-step QA workflow using MCP services and AI agents
to go from a Jira user story to committed automated test scripts.

- Jira instance: https://ayeshashackathon2026.atlassian.net
- Jira story: SCRUM-5
- Application under test: https://www.saucedemo.com
- Test credentials: username: standard_user | password: secret_sauce

---

## STEP 1: Read Jira User Story

### Prompt

```
Use the Atlassian MCP server to fetch Jira story SCRUM-5 from:
https://ayeshashackathon2026.atlassian.net/browse/SCRUM-5

Summarize:
1. Story title and description
2. Acceptance criteria
3. Assignee and status
4. Application URL and test credentials if mentioned
```

### Expected Output

1. Story title and description
2. Full list of acceptance criteria
3. Story metadata — assignee, status, sprint
4. Application URL and credentials confirmed

---

## STEP 2: Generate Test Cases

### Prompt

```
Based on Jira story SCRUM-5 just fetched, generate comprehensive test cases covering:
- Functional positive scenarios
- Negative scenarios (invalid data, empty fields, validation errors)
- Edge cases and boundary conditions
- Exploratory scenarios
- Security scenarios (e.g. SQL injection in form fields)
- Navigation flow tests
- UI element validation

Save all test cases to: test-cases/SCRUM-5/test-cases.md

Each test case must include:
- Test case ID (e.g. TC-001)
- Test case title
- Type (Functional / Negative / Edge / Exploratory / Security)
- Preconditions
- Step by step actions
- Expected result
```

### Expected Output

1. test-cases/SCRUM-5/test-cases.md created
2. All scenario types covered
3. Each test case has ID, title, type, preconditions, steps, expected result

---

## STEP 3: Select Test Cases for Automation

### Prompt

```
Read the test cases from: test-cases/SCRUM-5/test-cases.md

Select all test cases that are suitable for Playwright automation.
Prioritise functional positive, negative, and edge case scenarios.

Save the selected test case IDs and titles to: test-cases/SCRUM-5/automation-candidates.md

Return:
1. List of selected test case IDs and titles
2. Reason each was selected
3. Any test cases excluded and why
```

### Expected Output

1. test-cases/SCRUM-5/automation-candidates.md created
2. Clear list of test cases selected for automation
3. Exclusion reasoning for any skipped

---

## STEP 4: Create Test Plan

### Prompt

```
Use the playwright-test-planner agent to create a comprehensive test plan.

Read the automation candidates from: test-cases/SCRUM-5/automation-candidates.md
Application URL: https://www.saucedemo.com
Credentials: username: standard_user | password: secret_sauce

Explore the application and map all workflows to the acceptance criteria from SCRUM-5.

Save the test plan to: specs/SCRUM-5-test-plan.md

Each scenario must include:
- Clear test case title matching the test case ID from Step 2
- Detailed step by step instructions
- Expected results for each step
- Test data requirements
```

### Expected Output

1. specs/SCRUM-5-test-plan.md created
2. All automation candidates covered
3. Each scenario has steps and expected results

---

## STEP 5: Generate Automation Scripts

### Prompt

```
Use the playwright-test-generator agent to create Playwright TypeScript automation scripts.

Review:
1. Test plan from: specs/SCRUM-5-test-plan.md
2. Automation candidates from: test-cases/SCRUM-5/automation-candidates.md

Generate scripts for each test scenario. Save to: tests/SCRUM-5/

Requirements:
- Follow Playwright best practices
- Include proper assertions using expect()
- Use descriptive test names matching test case IDs
- Use robust element selectors
- Add comments for complex steps
- Use proper wait strategies
- Add beforeEach and afterEach hooks
- Configure for Chrome, Edge, and Safari
- Reuse existing code where possible
```

### Expected Output

1. Test scripts created in tests/SCRUM-5/
2. Scripts follow Playwright best practices
3. All automation candidates have corresponding scripts

---

## STEP 6: Execute and Heal Automation Tests

### Prompt

```
Use the playwright-test-healer agent to run and heal all automation scripts.

1. Run all scripts in: tests/SCRUM-5/
2. Identify any failing tests
3. For each failing test:
   - Analyse the failure (selector issues, timing, assertion failures)
   - Auto heal by fixing selectors, adding waits, or adjusting assertions
   - Update the script with the fix
4. Re-run healed tests to verify they pass
5. Repeat until all tests are stable and passing
6. Document:
   - Initial pass/fail count
   - Healing activities performed
   - Final pass/fail count
   - Any tests that could not be healed
```

### Expected Output

1. All tests executed
2. Failing tests identified and healed
3. Final stable test results
4. Summary of healing activities

---

## STEP 7: Create Test Report

### Prompt

```
Create a comprehensive test execution report.

Compile results from:
- Step 4: Test plan
- Step 5: Generated automation scripts
- Step 6: Test execution and healing results

Save report to: test-results/SCRUM-5-test-report.md

Include:
1. Executive Summary
   - Total test cases planned
   - Total executed
   - Overall Pass/Fail/Blocked status

2. Automated Test Results
   - Initial results from Step 6
   - Healing activities performed
   - Final results after healing
   - Pass/Fail count per test suite

3. Defects Log (for any failed tests)
   - Bug ID
   - Severity (Critical / High / Medium / Low)
   - Title and description
   - Steps to reproduce
   - Expected vs actual behavior
   - Environment details

4. Test Coverage Analysis
   - Which acceptance criteria from SCRUM-5 are covered
   - Any gaps in coverage
   - Recommendations for additional testing

5. Summary and Recommendations
   - Overall quality assessment
   - Risk areas
   - Next steps
```

### Expected Output

1. test-results/SCRUM-5-test-report.md created
2. Clear Pass/Fail status for all scenarios
3. Defect log for any failures
4. Test coverage mapped to SCRUM-5 acceptance criteria

---

## STEP 8: Raise PR for Develop Branch

### Prompt

```
Use the GitHub MCP agent to raise a Pull Request for the develop branch.

Repository: https://github.com/asiddiqua-conga/ays-e2e-qa-workflow

1. Stage all new and modified files
2. Create a commit with this message:
   "feat(tests): Add complete test suite for SCRUM-5 checkout workflow

   - Add generated test cases
   - Add comprehensive test plan
   - Add Playwright automation scripts
   - Add test execution report
   - Covers functional, negative, edge, and security scenarios

   Resolves SCRUM-5"

3. Push to a new branch named: feature/SCRUM-5-automated-tests
4. Raise a PR from feature/SCRUM-5-automated-tests to develop
5. Add PR title: [SCRUM-5] Automated test suite for checkout workflow
6. Add PR description summarising what was added
```

### Expected Output

1. All files committed to feature branch
2. PR raised to develop branch
3. PR title and description set correctly
4. Link to the PR provided

---

## STEP 9: Run Smoke Tests on Develop

### Prompt

```
Once the PR from Step 8 is merged to develop, run smoke tests.

Run only the critical path tests from: tests/SCRUM-5/
These are the tests covering:
- Successful login
- Add item to cart
- Complete checkout happy path
- Order confirmation

Report:
1. Smoke test results — Pass/Fail for each
2. Any failures found
```

### Expected Output

1. Smoke tests executed on develop
2. Clear Pass/Fail for each critical path test
3. Any failures identified with details

---

## STEP 10: Fix Smoke Failures

### Prompt

```
If any smoke tests from Step 9 failed, fix them now.

Use the playwright-test-healer agent to:
1. Analyse each failure
2. Determine if it is a test issue or an application issue

If it is a test issue:
- Fix the test script
- Re-run smoke tests
- Repeat until all smoke tests pass

If it is an application issue:
- Document it clearly
- Do not attempt to fix the application
- Proceed to Step 12 to create a defect
```

### Expected Output

1. Test issues fixed and smoke tests passing
2. Application issues clearly identified and documented
3. Final smoke test results

---

## STEP 11: Raise PR for Master

### Prompt

```
Use the GitHub MCP agent to raise a Pull Request from develop to master.

Before raising the PR, review:
1. Coding standards — consistent naming, proper comments, no hardcoded values
2. Security issues — no credentials or tokens in code, no sensitive data exposed
3. Test reliability — no flaky tests, proper wait strategies used

Repository: https://github.com/asiddiqua-conga/ays-e2e-qa-workflow

Raise PR with:
- Title: [SCRUM-5] Merge tested checkout automation to master
- Description: Summary of what is included, test results, and quality assessment
- Confirm all smoke tests are passing before raising
```

### Expected Output

1. Code review completed — standards and security checked
2. PR raised from develop to master
3. PR description includes test results summary
4. Link to the PR provided

---

## STEP 12: Create Defect in Jira for Application Issues

### Prompt

```
If any application issues were found during smoke testing in Step 10,
create a defect in Jira for each one.

Use the Atlassian MCP server to create defects at:
https://ayeshashackathon2026.atlassian.net

For each defect create:
- Issue type: Bug
- Project: SCRUM
- Summary: Clear one line description of the issue
- Priority: Critical / High / Medium / Low based on severity
- Description including:
  - Steps to reproduce
  - Expected behavior
  - Actual behavior
  - Environment details
- Link to parent story: SCRUM-5

Return:
1. Defect ID created for each issue
2. Link to each defect in Jira
```

### Expected Output

1. Defect created in Jira for each application issue
2. Defect ID and link returned for each
3. Defects linked to SCRUM-5

---

## Complete Workflow — Single Combined Prompt

Copy this block and paste into a fresh Copilot Chat window.

```
I want to demonstrate a complete end-to-end autonomous QA workflow.

Jira story: SCRUM-5
Jira URL: https://ayeshashackathon2026.atlassian.net/browse/SCRUM-5
Application: https://www.saucedemo.com
Credentials: username: standard_user | password: secret_sauce
GitHub repo: https://github.com/asiddiqua-conga/ays-e2e-qa-workflow

STEP 1 — READ JIRA STORY:
Use the Atlassian MCP server to fetch SCRUM-5 from:
https://ayeshashackathon2026.atlassian.net/browse/SCRUM-5
Return story title, acceptance criteria, and metadata.

STEP 2 — GENERATE TEST CASES:
Based on SCRUM-5, generate test cases covering functional positive, negative,
edge cases, exploratory, and security scenarios.
Save to: test-cases/SCRUM-5/test-cases.md
Each test case needs ID, title, type, preconditions, steps, expected result.

STEP 3 — SELECT AUTOMATION CANDIDATES:
Read test-cases/SCRUM-5/test-cases.md and select test cases suitable for automation.
Save selected cases to: test-cases/SCRUM-5/automation-candidates.md

STEP 4 — CREATE TEST PLAN:
Use the playwright-test-planner agent to explore https://www.saucedemo.com
and create a test plan based on automation candidates.
Save to: specs/SCRUM-5-test-plan.md

STEP 5 — GENERATE AUTOMATION SCRIPTS:
Use the playwright-test-generator agent to create Playwright TypeScript scripts
for all scenarios in specs/SCRUM-5-test-plan.md
Save to: tests/SCRUM-5/
Follow Playwright best practices, use beforeEach/afterEach hooks,
configure for Chrome, Edge and Safari.

STEP 6 — EXECUTE AND HEAL TESTS:
Use the playwright-test-healer agent to run all scripts in tests/SCRUM-5/
Identify and auto heal any failures.
Re-run until all tests are stable and passing.
Document initial results, healing activities, and final results.

STEP 7 — CREATE TEST REPORT:
Create a test execution report at: test-results/SCRUM-5-test-report.md
Include executive summary, test results, defects log, coverage analysis,
and recommendations. Map coverage to SCRUM-5 acceptance criteria.

STEP 8 — RAISE PR FOR DEVELOP:
Use the GitHub MCP agent to commit all files, push to branch
feature/SCRUM-5-automated-tests, and raise a PR to develop.
Commit message: feat(tests): Add complete test suite for SCRUM-5 checkout workflow

STEP 9 — RUN SMOKE TESTS:
Run critical path smoke tests from tests/SCRUM-5/ covering login,
add to cart, checkout, and order confirmation.
Report Pass/Fail for each.

STEP 10 — FIX SMOKE FAILURES:
If smoke tests failed due to test issues — fix and rerun.
If smoke tests failed due to application issues — document them for Step 12.

STEP 11 — RAISE PR FOR MASTER:
Review code for standards and security issues.
Use the GitHub MCP agent to raise a PR from develop to master.
Include test results summary in the PR description.

STEP 12 — CREATE JIRA DEFECTS:
If any application issues were found in Step 10, use the Atlassian MCP server
to create Bug defects in project SCRUM at:
https://ayeshashackathon2026.atlassian.net
Link each defect to SCRUM-5.
Return defect IDs and links.

Provide status updates after each step completes.
```

---

## Notes

- Replace https://github.com/asiddiqua-conga/ays-e2e-qa-workflow with your actual repo URL before running
- Always use a fresh Copilot Chat window for each full run
- qTest is replaced by local folder storage for hackathon demo purposes
- Personal Jira at https://ayeshashackathon2026.atlassian.net is used for story input and defect creation
- Atlassian MCP will prompt for OAuth login — use your personal Gmail account
- Steps 1-7 follow Amar's proven workflow pattern
- Steps 8-12 extend it with PR automation, smoke testing, and defect management