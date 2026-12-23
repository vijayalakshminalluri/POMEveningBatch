# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Multipledata.spec.ts >> using Json data file >> validating customerpage Infosys
- Location: tests\Multipledata.spec.ts:27:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('#tbl_a_customerslist tbody').locator('tr').filter({ hasText: 'Customer-00000002424' })
Expected: visible
Error: Target page, context or browser has been closed

Call log:
  - Expect "toBeVisible" locator('#tbl_a_customerslist tbody').locator('tr').filter({ hasText: 'Customer-00000002424' }) with timeout 5000ms
  - waiting for locator('#tbl_a_customerslist tbody').locator('tr').filter({ hasText: 'Customer-00000002424' })
  - Target page, context or browser has been closed

```

```
Error: browserContext.close: Target page, context or browser has been closed
```