export function getLoginCredentials() {
    const email = Cypress.env('LOGIN_EMAIL');
    const password = Cypress.env('LOGIN_PASSWORD');

    if (typeof email !== 'string' || !email.trim() ||
        typeof password !== 'string' || !password) {
        throw new Error('Set CYPRESS_LOGIN_EMAIL and CYPRESS_LOGIN_PASSWORD before running login scenarios.');
    }

    return { email, password };
}

const login_objects = {
    url_env: 'https://demowebshop.tricentis.com/login',

    email_input: 'input[id="Email"]',
    password_input: 'input[id="Password"]',
    login_btn: 'input[value="Log in"]',
    forgot_password: 'a[href="/passwordrecovery"]',
    Home_header: 'div[class="header-links-wrapper"]',
} 


export default login_objects