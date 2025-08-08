terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

# BUG: Missing LocalStack configuration
provider "aws" {
  region = "us-east-1"
}

# BUG: Missing required tags and incomplete resource
resource "aws_vpc" "main" {
  cidr_block = "10.0.0.0/16"
  
  # TODO: Add required tags
}

# TODO: Complete the subnet configuration
resource "aws_subnet" "public" {
  # Missing configuration
}

# BUG: Security group too permissive
resource "aws_security_group" "app" {
  name_prefix = "app-"
  vpc_id      = aws_vpc.main.id

  ingress {
    from_port   = 0
    to_port     = 65535
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # TODO: Add proper egress rules
}

# TODO: Add S3 bucket for application assets
# TODO: Add RDS instance
# TODO: Add ALB configuration