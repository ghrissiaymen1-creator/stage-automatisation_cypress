Feature: Compare products on Demo Web Shop
Description: This feature tests the product comparison functionality on Demo Web Shop.
Scenario: Compare two products
        Given I am on the login page
        When I enter valid credentials 
        Then I should be Logged In
        When I navigate to product page
        And I select two products to compare
        Then I should see the compare products list
        