const endToEndShoppingPageObject = {

checkBox: 'input#termsofservice',
checkoutBtn: 'button[id="checkout"]',
billingAdresseDropdown: 'select#billing-address-select',
billingOptinTwo: 'New Address',
firstNameInput: 'input#BillingNewAddress_FirstName',
lastNameInput: 'input#BillingNewAddress_LastName',
emailInput: 'input#BillingNewAddress_Email',
countryDropdownList: 'select#BillingNewAddress_CountryId',
countryOption:'33',
statedropDownList:'select#BillingNewAddress_StateProvinceId',
stateOption:'0',
cityInput:'input#BillingNewAddress_City',
adresse1Input:'input#BillingNewAddress_Address1',
zipCodeInput:'input#BillingNewAddress_ZipPostalCode',
phoneNumberInput:'input#BillingNewAddress_PhoneNumber',
continueBtn:'input[onclick="Billing.save()"]',
shippingContinueBtn:'input[onclick="Shipping.save()"]',
shipppingMethodRadion:'input#shippingoption_1',
shippingMethodContinueBtn:'input[onclick="ShippingMethod.save()"]',
paymentMethodRadio: 'input#paymentmethod_0',
paymentMethodContinueBtn:'input[onclick="PaymentMethod.save()"]',
paymentInformationMessage:'tbody tr td p',
paymentInformationContinueBtn:'input[onclick="PaymentInfo.save()"]',
confirmOrderBtn:'input[onclick="ConfirmOrder.save()"]',
successMessage:'div[class="title"]',
successMessageBtn:'input[value="Continue"]',
logOutBtn:'a[class="ico-logout"]',
logInBtn:'a[class="ico-login"]',







};
export default endToEndShoppingPageObject;