Feature: End to End Shopping Experience

Description: This feature tests the complete shopping experience from browsing products to checkout.

Scenario: complete shopping experience
        Given I am logged in via API session cookie
        Then I should be Logged In
        When I navigate to product page
        And I select product options and add to cart
        Then product should be added
        When I am on the checkout page
        And I enter shipping and payment details and confirm the payment
        Then I should see order confirmation
        Then I log out from the application

        


