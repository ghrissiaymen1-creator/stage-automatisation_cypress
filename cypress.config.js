// Chargement des modules principaux de configuration Cypress, bundler esbuild, Cucumber et export Excel
const { defineConfig } = require("cypress");
const createBundler = require('@bahmutov/cypress-esbuild-preprocessor');
const { addCucumberPreprocessorPlugin } = require('@badeball/cypress-cucumber-preprocessor');
const { createEsbuildPlugin } = require('@badeball/cypress-cucumber-preprocessor/esbuild');
const xlsx = require('xlsx');
const ExcelJS = require('exceljs');

module.exports = defineConfig({
  // ✅ 1. AJOUT : Configuration du reporter Mochawesome
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports/html',
    charts: true,
    reportPageTitle: 'Rapport Tests Automatisés',
    embeddedScreenshots: true,
    inlineAssets: true,
  },
  e2e: {
    // Point d'entrée Node.js exécuté avant le lancement des tests (hors navigateur)
    async setupNodeEvents(on, config) {
      const tags =
        config.env?.TAGS ??
        config.env?.tags ??
        process.env.TAGS ??
        process.env.CYPRESS_TAGS ??
        config.expose?.tags;

      if (typeof tags === 'string' && tags.trim()) {
        config.expose = {
          ...config.expose,
          tags: tags.trim(),
        };
      }

      // Initialise le préprocesseur Cucumber pour compiler les fichiers .feature
      await addCucumberPreprocessorPlugin(on, config);

      // Configure esbuild pour transpiler les fichiers de test et step definitions
      on('file:preprocessor', createBundler({
        plugins: [createEsbuildPlugin(config)],
      }));

      // Déclaration des tâches exécutées côté Node.js (accessibles via cy.task(...))
      on('task', {
        // Tâche générique d'export tabulaire simple (.xlsx) via la librairie 'xlsx'
        writeXLSX({ filePath, rows, sheetName = 'Sheet1' }) {
          const worksheet = xlsx.utils.json_to_sheet(rows);
          const workbook = xlsx.utils.book_new();
          xlsx.utils.book_append_sheet(workbook, worksheet, sheetName);
          xlsx.writeFile(workbook, filePath);
          return null;
        },

        // Tâche générique d'export Excel (.xlsx) avec mise en forme et intégration d'images via ExcelJS
        async writeXLSXWithImages({
          filePath,
          rows = [],
          columns = null,
          sheetName = 'Sheet1',
          imageField = 'imageBinary',
          imageExtField = 'imageExt',
          imageKey = 'image',
          imageColIndex = null,
          imageSize = { width: 85, height: 85 },
          rowHeight = 85,
          wrapTextColumns = [],
        }) {
          // Création du classeur et de l'onglet cible
          const workbook = new ExcelJS.Workbook();
          const sheet = workbook.addWorksheet(sheetName);

          // Résolution des colonnes : utilise celles passées en paramètre ou les déduit automatiquement depuis 'rows'
          const resolvedColumns =
            columns ||
            (rows.length > 0
              ? Object.keys(rows[0])
                .filter((k) => k !== imageField && k !== imageExtField)
                .map((key) => ({ header: key, key, width: 22 }))
              : []);

          // Application de la définition des colonnes (en-têtes, clés et largeurs)
          sheet.columns = resolvedColumns;

          // Parcours de chaque ligne de données pour peupler le texte, le style et l'image associée
          for (let i = 0; i < rows.length; i++) {
            const item = rows[i];

            // Construction de l'objet ligne selon les clés des colonnes résolues
            const rowData = {};
            for (const col of resolvedColumns) {
              rowData[col.key] = item[col.key] ?? '';
            }

            // Ajout de la ligne et réglage de sa hauteur
            const row = sheet.addRow(rowData);
            row.height = rowHeight;

            // Activation du retour à la ligne automatique (wrapText) sur les colonnes demandées
            for (const colKey of wrapTextColumns) {
              const cell = row.getCell(colKey);
              cell.alignment = {
                ...(cell.alignment || {}),
                wrapText: true,
                vertical: 'middle',
              };
            }

            // Insertion de l'image binaire dans la colonne dédiée si des données binaires sont présentes
            const imgData = item[imageField];
            if (imgData) {
              // Détermine l'index de colonne (0-based) via imageColIndex ou la clé 'image'
              const targetCol =
                typeof imageColIndex === 'number'
                  ? imageColIndex
                  : resolvedColumns.findIndex((c) => c.key === imageKey);

              if (targetCol >= 0) {
                // Convertit la chaîne binaire en Buffer Node.js et identifie l'extension (png ou jpeg)
                const buffer = Buffer.isBuffer(imgData)
                  ? imgData
                  : Buffer.from(imgData, 'binary');
                const ext = item[imageExtField] === 'png' ? 'png' : 'jpeg';

                // Enregistre l'image dans le classeur puis l'ancre sur la cellule (ligne i + 1 après l'en-tête)
                const imageId = workbook.addImage({
                  buffer,
                  extension: ext,
                });

                sheet.addImage(imageId, {
                  tl: { col: targetCol, row: i + 1 },
                  ext: imageSize,
                });
              }
            }
          }

          // Écriture finale du fichier .xlsx sur le disque
          await workbook.xlsx.writeFile(filePath);
          return null;
        },
      });
      // ✅ 2. AJOUT : Enregistrement du plugin Mochawesome
      require('cypress-mochawesome-reporter/plugin')(on);

      return config;
    },

    // Chemin des fichiers Gherkin (.feature) exécutés par Cypress
    specPattern: 'cypress/E2E/**/*.feature'
  },
});