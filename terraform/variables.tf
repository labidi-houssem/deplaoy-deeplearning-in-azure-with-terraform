variable "subscription_id" {
  description = "Azure Subscription ID"
  type        = string
}

variable "location" {
  description = "Azure region"
  type        = string
  default     = "East US"
}

variable "resource_group_name" {
  description = "Resource Group name"
  type        = string
  default     = "plant-disease-rg"
}

variable "acr_name" {
  description = "Azure Container Registry name"
  type        = string
  default     = "plantdiseaseacr"
}

variable "container_app_name" {
  description = "Container App name"
  type        = string
  default     = "plant-disease-api"
}

variable "image_tag" {
  description = "Docker image tag"
  type        = string
  default     = "latest"
}
