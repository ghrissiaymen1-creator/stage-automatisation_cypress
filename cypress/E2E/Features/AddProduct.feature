Feature: Add product to cart

   
    Scenario background: Login with valid credentials

     Scenario: Add a product to the cart

Given I navigate to product page

When I select product options and add to cart

Then product should be added
