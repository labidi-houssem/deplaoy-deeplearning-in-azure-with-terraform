output "api_url" {
  description = "The public URL of the Container App"
  value       = azurerm_container_app.app.latest_revision_fqdn
}
