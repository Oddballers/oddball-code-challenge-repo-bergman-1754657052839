# Setup Instructions

## DevOps Challenge Environment

This repository contains a **broken infrastructure setup** that you need to debug, fix, and complete. The challenge includes Docker containers, Terraform infrastructure, monitoring setup, and CI/CD pipelines - all with intentional bugs and incomplete configurations.

## Recommended Setup (with Dev Container)

1.  **Open the repository in VS Code.**
2.  When prompted, click **"Reopen in Container"**.
3.  The DevOps environment will build with Terraform, Docker, AWS CLI, and other tools.
4.  Once ready, start debugging:
    ```bash
    # Try to run the broken setup (it will fail!)
    docker-compose up -d
    ```

## Manual Setup

If you prefer not to use Dev Containers:

### Prerequisites
- Docker & Docker Compose
- Terraform 1.6+
- AWS CLI
- Node.js 18+
- LocalStack (for AWS mocking)

### Getting Started

1.  Clone this repository
2.  Install dependencies:
    ```bash
    bun install
    ```
3.  Try to start the infrastructure (expect failures!):
    ```bash
    # This will fail - your job is to fix it!
    docker-compose up -d
    ```
4.  Debug and fix the Terraform configuration:
    ```bash
    cd terraform
    terraform init
    terraform plan  # This will also fail initially
    ```
5.  Run tests to see what's broken:
    ```bash
    bun test
    ```

## Your Mission

1.  **Debug Docker Issues**: Fix Dockerfile, docker-compose.yml, and container configurations
2.  **Complete Terraform Infrastructure**: Fix AWS resource configurations and add missing components
3.  **Fix Monitoring**: Debug Prometheus setup and application metrics
4.  **Complete CI/CD Pipeline**: Fix GitHub Actions workflow
5.  **Setup LocalStack**: Configure local AWS services for testing

## Success Criteria

- All containers start without errors
- Infrastructure deploys via Terraform
- Application serves metrics on /metrics endpoint
- Health checks pass
- CI/CD pipeline validates changes
- Local development works with LocalStack

## Time Estimate
3-4 hours

## Difficulty Level
senior

## Submission
When complete, push your changes to a new branch and create a pull request with your solution.
