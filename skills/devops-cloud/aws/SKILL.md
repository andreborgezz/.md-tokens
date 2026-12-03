---
name: aws
description: Design and troubleshoot AWS infrastructure following least-privilege IAM, IaC-first provisioning, network isolation, and cost/observability hygiene. Use when configuring AWS services, IAM policies, S3, ECS/Lambda, or RDS.
category: devops-cloud
tags: [aws, iam, cloud, s3, ecs, lambda, iac]
complexity: high
version: 1.0.0
---

# AWS Cloud & Infrastructure

## When to Use
- Provisioning or reviewing AWS resources (IAM, S3, VPC, ECS, Lambda, RDS, SQS).
- Writing Infrastructure as Code (Terraform/CDK/SAM) or debugging permissions/networking.

## Core Standards
1. **Least-Privilege IAM**
   - Scope `Action` and `Resource` ARNs narrowly; never use `"Action": "*"` or `"Resource": "*"` outside read-only/explicitly required scopes.
   - Use IAM Roles (OIDC for CI/CD, task/execution roles for ECS/Lambda) instead of static long-lived `AWS_ACCESS_KEY_ID` keys.
2. **Infrastructure as Code (IaC) First**
   - Define infrastructure in Terraform/CDK/CloudFormation rather than manual console clicks.
   - Tag every resource consistently (`Environment`, `Project`, `Owner`, `ManagedBy`).
3. **Storage & Data Protection**
   - Block public access on S3 buckets by default; enable server-side encryption (SSE-S3/KMS) and lifecycle rules for logs/temp artifacts.
   - Keep RDS/databases in private subnets with no public IP; store credentials in Secrets Manager / SSM Parameter Store.
4. **Resilience & Cost Control**
   - Set CloudWatch Log Group retention (e.g., 14–90 days) so logs don't grow forever.
   - Configure Dead-Letter Queues (DLQs) for async Lambda/SQS pipelines and set billing alarms/budgets.

## Guardrails
- Never commit AWS credentials or account-specific secrets to git.
- Verify blast radius (`terraform plan` / change sets) before applying destructive or IAM/VPC changes.
