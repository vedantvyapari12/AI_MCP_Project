pipeline {
    agent any

    environment {
        CI = 'true'
    }

    stages {
        stage('Prepare Allure results') {
            steps {
                bat 'if exist allure-results rmdir /s /q allure-results'
                bat 'if exist allure-report-current rmdir /s /q allure-report-current'
            }
        }

        stage('Install dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Install Playwright browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Playwright tests') {
            steps {
                bat 'npm test'
            }
        }
    }

    post {
        always {
            script {
                def allureExitCode = bat(returnStatus: true, script: 'npm run allure:generate')
                archiveArtifacts artifacts: 'allure-report-current/**, allure-results/**, test-results/**', allowEmptyArchive: true
                if (allureExitCode != 0) {
                    error('Allure report generation failed. Check the pipeline logs for details.')
                }
            }
        }
    }
}
