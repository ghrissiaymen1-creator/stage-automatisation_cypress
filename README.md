# Cypress automation

## Login credentials

Login scenarios require the `CYPRESS_LOGIN_EMAIL` and
`CYPRESS_LOGIN_PASSWORD` environment variables. Set them in your local
environment before running Cypress; do not commit credentials.

For example, in PowerShell:

```powershell
$env:CYPRESS_LOGIN_EMAIL = "your-test-account-email"
$env:CYPRESS_LOGIN_PASSWORD = "your-test-account-password"
npx cypress run --browser chrome --spec "cypress/E2E/Features/End-to-EndShoppingAPI.feature"
```
