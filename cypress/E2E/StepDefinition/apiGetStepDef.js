var { Given, When, Then, DataTable } = require('@badeball/cypress-cucumber-preprocessor');

let apiResponse;
Given('I send a GET request to the API endpoint', () => {
    // [Given] Sets up the initial state of the system.
    cy.log('Sending GET request to the Dog API breeds endpoint...');
    cy.request({
        method: 'GET',
        url: 'https://dogapi.dog/api/v2/breeds',
        headers: {
            'Accept': 'application/json'
        }
    }).as('apiResponse');
});

Then('I should receive a successful response with status code {int}', (statusCode) => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get('@apiResponse').then((response) => {
        apiResponse = response; //enregistre la réponse pour une utilisation ultérieure

        // 1. Vérifier le code HTTP (ex: 200)
        expect(response.status).to.eq(statusCode);

        // 2. Vérifier que le corps de réponse n'est pas vide et contient la clé "data"
        expect(response.body).to.not.be.empty;
        expect(response.body).to.have.property('data');
        expect(response.body.data).to.be.an('array').and.not.be.empty;

        // 3. Vérifier les métadonnées et la pagination ("meta")
        expect(response.body).to.have.property('meta');
        expect(response.body.meta.pagination.current).to.eq(1);
        expect(response.body.meta.pagination.records).to.be.greaterThan(0);

        // 4. Vérifier la structure du premier élément (une race de chien)
        const firstBreed = response.body.data[0];
        expect(firstBreed).to.have.property('id');
        expect(firstBreed).to.have.property('type', 'breed');
        expect(firstBreed.attributes).to.have.property('name');
        expect(firstBreed.attributes.name).to.be.a('string').and.not.be.empty;
    });

});

Then('I extract, sort the breeds and export them to CSV files', () => {
    // [Then] Describes the expected outcome or result of the scenario.

    // 1. Export des noms de races dans cypress/fixtures/dognames.csv
    const csvNames = apiResponse.body.data.map(b => b.attributes.name.replace(/"/g, '""'));
    cy.writeFile('cypress/fixtures/dognames.csv', csvNames.join('\n'));

    // 2. Extraction du nom et du poids maximal
    const breeds = apiResponse.body.data.map(b => ({
        name: b.attributes.name,
        maxWeight: Math.max(b.attributes.male_weight?.max || 0, b.attributes.female_weight?.max || 0)
    }));

    // 3. Tri alphabétique (A - Z) et tri par poids maximal décroissant
    const sortedByName = [...breeds].sort((a, b) => a.name.localeCompare(b.name));
    const sortedByWeight = [...breeds].sort((a, b) => b.maxWeight - a.maxWeight);

    cy.log('Breeds by weight :\n' + sortedByWeight.map(b => `- ${b.name}: ${b.maxWeight}kg`).join('\n'));

    // 4. Génération du fichier combiné dans cypress/fixtures/combined.csv
    const header = 'Breed,MaxWeight(kg)';
    const BynameSection = ['Sorted By Name', header, ...sortedByName.map(b => `${b.name},${b.maxWeight}`)].join('\n');
    const ByWeightSection = ['Sorted By Max Weight', header, ...sortedByWeight.map(b => `${b.name},${b.maxWeight}`)].join('\n');
    const combined = BynameSection + '\n\n' + ByWeightSection;

    cy.writeFile('cypress/fixtures/combined.csv', combined);

    //5. Vérification du contenu du fichier combiné
    cy.readFile('cypress/fixtures/combined.csv').then((content) => {
        expect(content).to.be.a('string').and.not.be.empty;
        expect(content).to.include('Sorted By Name');
        expect(content).to.include('Breed,MaxWeight(kg)');
        expect(content).to.include('Sorted By Max Weight');

    });

});