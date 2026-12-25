pipeline{
    agent any

    environment{
        NODE_HOME = 'c:\\Program Files\\nodejs'
        PATH = "${env.path};${NODE_HOME}"
    }
    stages{
        stage('Verify Environment'){
            steps {
                echo 'Verifying Env Steup'
                bat 'node -v'
                bat 'npm -v'
                bat 'git --version'   
            }
        }
        stage ('Checkout Code') {
            steps {
                echo 'Checking out code from Github...'
                checkout([
                    $class: 'GitSCM',
                    branches: [[name: '*/main']],
                    userRemoteConfigs: [[
                        url: 'https://github.com/ghrissiaymen1-creator/stage-automatisation_cypress.git',
                        credentialsId: 'autog31'
                    ]]
                ])
            }
        }
        stage ('Install Dependencies') {
            steps {
                echo 'Installing Project Dependencies'
                bat 'npm install'
            }
        }
        stage ('Create Reports Directories') {
            steps {
                bat '''
                if not exist "cypress\\reports\\html" mkdir "cypress\\reports\\html"
                '''
            }
        }
        stage('Run Cypress Tests') {
            steps {
                echo 'Running Cypress tests in headless mode'
                bat 'npx cypress run --headless --browser chrome'
            }
        }   
    }
    post {
        always {
            publishHTML(target: [
                allowMissing: false,
                alwaysLinkToLastBuild: true,
                keepAll: true,
                reportDir: 'cypress/reports/html',
                reportFiles: 'index.html',
                reportName: 'Cypress Mochawesome Report'
            ])
            archiveArtifacts artifacts: 'cypress/screenshots/*/', allowEmptyArchive: true
        }
    }
}