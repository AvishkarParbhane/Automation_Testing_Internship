pipeline {

    // Agent
    agent any

    // Environment Variables
    environment {

        BASE_URL = 'https://www.saucedemo.com'

    }

    // Pipeline Stages
    stages {

        // Stage 1: Checkout Code

        stage('Checkout') {

            steps {

                echo 'Fetching GitHub Repository'

                checkout scm

            }

        }


        // Stage 2: Check Environment

        stage('Environment Setup') {

            steps {

                bat 'node --version'

                bat 'npm --version'

            }

        }


        // Stage 3: Install Dependencies

        stage('Install Dependencies') {

            steps {

                dir('SauceDemoPOMPattern') {

                    bat 'npm ci'

                }

            }

        }


        // Stage 4: Install Browser

        stage('Install Playwright Browser') {

            steps {

                dir('SauceDemoPOMPattern') {

                    bat 'npx playwright install chromium'

                }

            }

        }


        // Stage 5: Execute Tests

        stage('Execute Smoke Tests') {

            steps {

                dir('SauceDemoPOMPattern') {

                    bat 'npx playwright test --reporter=html'

                }

            }

        }

    }


    // Post Execution

    post {

        always {

            archiveArtifacts artifacts: 'SauceDemoPOMPattern/playwright-report/**',
                             allowEmptyArchive: true

            echo 'Pipeline Execution Completed'

        }

        success {

            echo 'All Automation Tests Passed'

        }

        failure {

            echo 'Automation Tests Failed'

        }

    }

}