Feature: Dog API Breeds Management 

    Feature Description: 

    Scenario: Extract dog breeds details and export them to a single Excel file

    Given I send a GET request to the API endpoint
    Then I should receive a successful response with status code 200
    When I extract the name, description, life expectancy and options for each breed
    Then I export all breeds details to an Excel file