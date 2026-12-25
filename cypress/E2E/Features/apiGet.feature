Feature: API GET Request Testing

    Scenario: Test API GET Request
        Given I send a GET request to the API endpoint
        Then I should receive a successful response with status code 200
        And I extract, sort the breeds and export them to CSV files