# DevOps Challenge: Fix & Complete the Infrastructure

## Overview
This application infrastructure is in a broken state. Your job is to debug, fix, and complete the missing pieces.

## Known Issues (Find More!)
- Docker configuration has several bugs
- Terraform infrastructure is incomplete
- Monitoring setup is misconfigured
- CI/CD pipeline is missing critical steps
- Local development setup doesn't work

## Getting Started

### Prerequisites
- Docker & Docker Compose
- Terraform
- AWS CLI
- Node.js 18+

### Quick Start (Currently Broken!)
```bash
# This won't work until you fix things!
docker-compose up -d
terraform init
terraform plan
```

## Tasks

### 1. Fix Docker Configuration
- [ ] Debug Dockerfile issues
- [ ] Fix docker-compose.yml problems
- [ ] Implement proper security practices
- [ ] Add health checks

### 2. Complete Terraform Infrastructure  
- [ ] Fix provider configuration for LocalStack
- [ ] Complete VPC and networking setup
- [ ] Add missing AWS resources
- [ ] Implement proper tagging

### 3. Fix Monitoring
- [ ] Debug Prometheus configuration
- [ ] Fix metrics endpoints
- [ ] Add missing exporters
- [ ] Implement alerting rules

### 4. Complete CI/CD Pipeline
- [ ] Fix GitHub Actions workflow
- [ ] Add missing validation steps  
- [ ] Implement deployment strategy
- [ ] Add rollback capabilities

### 5. Local Development Setup
- [ ] Configure LocalStack integration
- [ ] Create setup scripts
- [ ] Add validation scripts
- [ ] Document the process

## Success Criteria
- All containers start successfully
- Infrastructure deploys via Terraform
- Monitoring collects metrics
- CI/CD pipeline passes
- Documentation is clear and complete

## Bonus Challenges
- Implement automated testing
- Add security scanning
- Optimize for production
- Add observability dashboards

Good luck! The previous engineer left some... interesting... choices for you to discover. 🐛