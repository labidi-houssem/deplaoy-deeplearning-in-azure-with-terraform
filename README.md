# Plant Disease API – Azure Infrastructure with Terraform

## Overview

This project demonstrates the automated deployment of a containerized Plant Disease Detection API on Microsoft Azure using **Terraform (Infrastructure as Code)**.

The objective is to provision the required Azure infrastructure automatically, making the deployment reproducible, scalable, and easier to maintain.

## Architecture

The infrastructure consists of the following Azure resources:

- **Azure Resource Group:** Groups all project resources.
- **Azure Container Registry (ACR):** Stores the Docker image of the Plant Disease API.
- **Log Analytics Workspace:** Centralizes logs for monitoring and troubleshooting.
- **Azure Container Apps Environment:** Provides the managed environment for running containerized applications.
- **Azure Container App:** Hosts and exposes the Plant Disease API through a public endpoint.

## Architecture Diagram

```text
                    Terraform
                        |
                        v
               Azure Resource Group
                        |
          +-------------+-------------+
          |             |             |
          v             v             v
         ACR       Log Analytics   Container Apps
                      Workspace     Environment
                                         |
                                         v
                                  Container App
                                         |
                                         v
                                  Plant Disease API
                                   (Docker Image)
                                         |
                                         v
                                    Public URL
```

## Technologies Used

| Technology | Purpose |
|---|---|
| Terraform | Infrastructure as Code |
| Microsoft Azure | Cloud platform |
| AzureRM Provider | Terraform integration with Azure |
| Azure Container Registry | Docker image registry |
| Azure Container Apps | Container deployment |
| Log Analytics | Log collection and analysis |
| Docker | Application containerization |

## Infrastructure Configuration

The Terraform configuration provisions the following resources:

| Resource | Configuration |
|---|---|
| Resource Group | Configurable name and region |
| Container Registry | Basic SKU |
| Log Analytics | 30-day retention |
| Container Apps Environment | Integrated with Log Analytics |
| Container App | 1 vCPU and 2 GiB memory |
| Ingress | External access enabled |
| Application Port | 8000 |

The application uses the following environment variable:

```text
PORT=8000
```

## Project Structure

```text
plant-disease-azure/
│
├── main.tf
├── variables.tf
├── outputs.tf
├── terraform.tfvars
└── README.md
```

### File Description

- `main.tf`: Defines the Azure provider and infrastructure resources.
- `variables.tf`: Declares configurable infrastructure parameters.
- `outputs.tf`: Exposes the deployed API endpoint.
- `terraform.tfvars`: Provides environment-specific configuration values.
- `README.md`: Project documentation.

## Prerequisites

Before deploying the infrastructure, make sure you have:

- An active Microsoft Azure subscription.
- [Terraform](https://developer.hashicorp.com/terraform/install) installed.
- [Azure CLI](https://learn.microsoft.com/en-us/cli/azure/install-azure-cli) installed.
- Docker installed.
- Access to an Azure subscription with sufficient permissions.

## Deployment Guide

### 1. Authenticate with Azure

```bash
az login
```

Select the appropriate subscription:

```bash
az account set --subscription "<SUBSCRIPTION_ID>"
```

### 2. Configure Variables

Update your `terraform.tfvars` file with the required configuration:

```hcl
subscription_id    = "<SUBSCRIPTION_ID>"
location           = "East US"
resource_group_name = "plant-disease-rg"
acr_name            = "<UNIQUE_ACR_NAME>"
container_app_name  = "plant-disease-api"
image_tag           = "latest"
```

**Note:** Azure Container Registry names must be globally unique.

### 3. Initialize Terraform

```bash
terraform init
```

### 4. Validate the Configuration

```bash
terraform fmt -recursive
terraform validate
```

### 5. Review the Deployment Plan

```bash
terraform plan
```

### 6. Deploy the Infrastructure

```bash
terraform apply
```

Confirm the deployment when prompted.

### 7. Retrieve the API Endpoint

```bash
terraform output api_url
```

The command returns the public FQDN of the latest Container App revision.

## Docker Image Deployment

Terraform provisions the Azure infrastructure and references the Docker image stored in Azure Container Registry.

The Docker image must be built and pushed to ACR separately.

Example commands:

```bash
az acr login --name <ACR_NAME>

docker build -t <ACR_NAME>.azurecr.io/plant-disease-api:latest .

docker push <ACR_NAME>.azurecr.io/plant-disease-api:latest
```

After publishing the image, deploy or update the Container App using Terraform.

## Cleanup

To remove the infrastructure created by Terraform:

```bash
terraform destroy
```

Review the destruction plan before confirming.

## Security Considerations

For production environments, the following improvements are recommended:

- Use managed identities or federated authentication where possible.
- Avoid enabling ACR admin credentials in production.
- Store sensitive values securely and never commit credentials to Git.
- Protect Terraform state files, which may contain sensitive information.
- Use versioned Docker image tags instead of relying on `latest`.
- Enable appropriate access controls and network security.

## Key Learning Outcomes

Through this project, I gained practical experience in:

- Automating Azure infrastructure provisioning with Terraform.
- Managing Azure resources using the AzureRM provider.
- Deploying containerized applications with Azure Container Apps.
- Managing Docker images with Azure Container Registry.
- Integrating Log Analytics for centralized logging.
- Using Terraform variables, resources, dependencies, and outputs.

---

**Project Focus:** Infrastructure as Code | Microsoft Azure | Terraform | Containerization | Cloud Automation
