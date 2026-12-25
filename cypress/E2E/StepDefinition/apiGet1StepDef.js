// Import des mots-clés Gherkin fournis par le plugin Cucumber
const { Given, When, Then } = require('@badeball/cypress-cucumber-preprocessor');

// Tableau partagé entre les étapes du scénario pour stocker les races extraites
let extractedBreeds = [];

// Étape [When] : parcourt les pages de races, extrait les attributs et télécharge directement la miniature depuis attributes.images
When('I extract the name, description, life expectancy and options for each breed', () => {
  cy.get('@apiResponse').then((firstResponse) => {
    // Limite de pagination (mettre à 2 pour tester rapidement, ou Infinity pour récupérer les 283 races)
    const MAX_PAGES = Infinity;
    let pagesFetched = 0;

    // Réinitialise le tableau global avant de cumuler les races
    extractedBreeds = [];

    // Fonction récursive qui traite une page puis passe à la suivante
    const processPage = (pageResponse) => {
      pagesFetched += 1;
      const breeds = pageResponse.body?.data || [];

      cy.log(`Traitement de la page ${pagesFetched} (${breeds.length} races)`);

      cy.wrap(breeds).each((breed) => {
        const attr = breed.attributes || {};

        // Extraction des informations textuelles de la race
        const name = attr.name || '';
        const description = attr.description || '';

        const lifeMin = attr.life?.min ?? '';
        const lifeMax = attr.life?.max ?? '';
        const lifeExpectancy =
          lifeMin !== '' && lifeMax !== '' ? `${lifeMin} - ${lifeMax} years` : '';

        const hypoallergenic = attr.hypoallergenic ?? '';
        const maleWeight =
          attr.male_weight?.min != null && attr.male_weight?.max != null
            ? `${attr.male_weight.min} - ${attr.male_weight.max} kg`
            : '';
        const femaleWeight =
          attr.female_weight?.min != null && attr.female_weight?.max != null
            ? `${attr.female_weight.min} - ${attr.female_weight.max} kg`
            : '';

        // Récupère directement l'URL de la miniature (ou l'URL standard) dans attributes.images[0]
        const firstImage = Array.isArray(attr.images) ? attr.images[0] : null;
        const directImageUrl = firstImage?.thumb || firstImage?.url || null;

        // Si aucune URL d'image n'est présente, ajoute la ligne sans image
        if (!directImageUrl) {
          extractedBreeds.push({
            name,
            description,
            lifeExpectancy,
            hypoallergenic,
            maleWeight,
            femaleWeight,
            imageBinary: null,
            imageExt: 'jpeg',
          });
          return;
        }

        // Télécharge directement les octets de l'image depuis images.dogapi.dog
        cy.request({
          method: 'GET',
          url: directImageUrl,
          encoding: 'binary',
          failOnStatusCode: false,
        }).then((imgRes) => {
          let imageBinary = null;
          let imageExt = 'jpeg';

          if (imgRes.status === 200 && imgRes.body) {
            imageBinary = imgRes.body;
            const contentType = String(imgRes.headers['content-type'] || '').toLowerCase();
            if (contentType.includes('png')) {
              imageExt = 'png';
            }
          }

          extractedBreeds.push({
            name,
            description,
            lifeExpectancy,
            hypoallergenic,
            maleWeight,
            femaleWeight,
            imageBinary,
            imageExt,
          });
        });
      }).then(() => {
        // Navigation vers la page suivante via links.next ou meta.pagination (current / next / last)
        const nextUrl = pageResponse.body?.links?.next;
        const pagination = pageResponse.body?.meta?.pagination;
        const currentPage = pagination?.current;
        const lastPage = pagination?.last;

        if (pagesFetched >= MAX_PAGES) {
          cy.log(`Limite atteinte (${pagesFetched} pages). Total extrait : ${extractedBreeds.length} races`);
          return;
        }

        if (nextUrl) {
          cy.request({
            method: 'GET',
            url: nextUrl,
            failOnStatusCode: false,
          }).then((nextRes) => {
            processPage(nextRes);
          });
        } else if (currentPage && lastPage && currentPage < lastPage) {
          const baseUrl = (firstResponse.allRequestUrl || 'https://dogapi.dog/api/v2/breeds').split('?')[0];
          cy.request({
            method: 'GET',
            url: `${baseUrl}?page[number]=${currentPage + 1}`,
            failOnStatusCode: false,
          }).then((nextRes) => {
            processPage(nextRes);
          });
        } else {
          cy.log(`Extracted ${extractedBreeds.length} breeds across ${pagesFetched} pages`);
        }
      });
    };

    processPage(firstResponse);
  });
});

// Étape [Then] : exporte les 283 races extraites et leurs images dans dog_breeds.xlsx
Then('I export all breeds details to an Excel file', () => {
  expect(extractedBreeds).to.be.an('array').and.not.be.empty;

  cy.task('writeXLSXWithImages', {
    filePath: 'cypress/fixtures/dog_breeds.xlsx',
    sheetName: 'DogBreeds',
    rows: extractedBreeds,
    rowHeight: 85,
    wrapTextColumns: ['description'],
    columns: [
      { header: 'name', key: 'name', width: 26 },
      { header: 'description', key: 'description', width: 50 },
      { header: 'lifeExpectancy', key: 'lifeExpectancy', width: 18 },
      { header: 'hypoallergenic', key: 'hypoallergenic', width: 16 },
      { header: 'maleWeight', key: 'maleWeight', width: 16 },
      { header: 'femaleWeight', key: 'femaleWeight', width: 16 },
      { header: 'image', key: 'image', width: 18 },
    ],
  }).then(() => {
    cy.log('Exported breeds with images to cypress/fixtures/dog_breeds.xlsx');
  });
});