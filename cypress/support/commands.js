// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


// ============================================================================
// Commande personnalisée : cy.loginByApi(email, password)
// Objectif : Authentifier un utilisateur sur Demo Web Shop via requêtes HTTP
// (GET + POST) et mettre la session en cache avec cy.session() pour éviter
// de rejouer le formulaire UI de login à chaque scénario.
// ============================================================================
Cypress.Commands.add('loginByApi', (email, password) => {
  const baseUrl = 'https://demowebshop.tricentis.com';

  // cy.session() sauvegarde les cookies, le localStorage et le sessionStorage
  // associés à la clé unique ['demowebshop-user', email].
  // Si la session existe déjà et passe la fonction validate(), Cypress la restaure
  // instantanément sans ré-exécuter les requêtes HTTP ci-dessous.
  cy.session(
    ['demowebshop-user', email],
    () => {
      // ----------------------------------------------------------------------
      // ÉTAPE 1 : Requête GET sur /login
      // Pourquoi : Le formulaire ASP.NET MVC de Demo Web Shop est protégé
      // contre les attaques CSRF par un jeton caché (
      // __RequestVerificationToken).
      // Ce GET charge le HTML de la page pour lire ce jeton et initialise
      // les premiers cookies de session (ex. ASP.NET_SessionId, Nop.customer).
      // ----------------------------------------------------------------------
      cy.request({
        method: 'GET',
        url: `${baseUrl}/login`,
      }).then((getRes) => {
        // Extraction de la valeur de l'attribut value="..." du champ caché
        // <input name="__RequestVerificationToken" type="hidden" value="..." />
        const match = getRes.body.match(
          /name="__RequestVerificationToken"[^>]*value="([^"]+)"/
        );
        const token = match ? match[1] : null;

        // Préparation du corps (payload) de la requête de connexion
        const formPayload = {
          Email: email,
          Password: password,
          RememberMe: 'false',
        };

        // Injection du jeton anti-CSRF s'il a bien été trouvé dans le HTML
        if (token) {
          formPayload.__RequestVerificationToken = token;
        }

        // --------------------------------------------------------------------
        // ÉTAPE 2 : Requête POST sur /login
        // Pourquoi : Soumet les identifiants et le jeton au serveur.
        // form: true -> envoie les données comme un formulaire HTML classique
        // (Content-Type: application/x-www-form-urlencoded).
        // failOnStatusCode: false -> empêche Cypress d'échouer si le serveur
        // répond par une redirection HTTP 302 après connexion réussie.
        // Cypress intercepte et stocke automatiquement les cookies renvoyés
        // par le serveur dans l'en-tête de réponse (Set-Cookie).
        // --------------------------------------------------------------------
        cy.request({
          method: 'POST',
          url: `${baseUrl}/login`,
          form: true,
          body: formPayload,
          failOnStatusCode: false,
        }).then((postRes) => {
          // Vérification que le serveur a bien accepté la requête (200 OK ou 302 Redirect)
          expect(postRes.status).to.be.oneOf([200, 302]);
        });
      });
    },
    {
      // ----------------------------------------------------------------------
      // ÉTAPE 3 : Validation du cache de session (validate)
      // Pourquoi : Avant de réutiliser une session en cache, Cypress exécute
      // cette vérification. Si le cookie a expiré côté serveur, 'Log out' sera
      // absent : validate() échoue volontairement et Cypress relance alors
      // automatiquement les étapes 1 et 2 pour recréer une session neuve.
      // ----------------------------------------------------------------------
      validate() {
        cy.request(`${baseUrl}/`).its('body').should('include', 'Log out');
      },
    }
  );

  // --------------------------------------------------------------------------
  // ÉTAPE 4 : Ouverture de l'application dans le navigateur
  // Pourquoi : cy.request() agit uniquement en arrière-plan sans charger de page.
  // cy.visit() ouvre la boutique dans la fenêtre de test avec les cookies
  // authentifiés déjà injectés dans le navigateur.
  // --------------------------------------------------------------------------
  cy.visit(`${baseUrl}/`);
});