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
        stage('Checkout Code'){
            steps{
                echo 'Checking out code from GitHub'
                checkout([$class: 'GitSCM',
                branches: [[name: '*/main']],
                userRemoteConfigs: [[url: 'https://github.com/your-repo.git']]])
            }
        }
    }
}