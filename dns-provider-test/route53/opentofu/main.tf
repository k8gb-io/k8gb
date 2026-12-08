resource "aws_route53_zone" "k8gb" {
  name          = var.dns_zone_name
  force_destroy = true
}

output "zone_id" {
  description = "Route 53 Hosted Zone ID"
  value       = aws_route53_zone.k8gb.zone_id
}

output "name_servers" {
  description = "Authoritative Route 53 nameservers for the hosted zone"
  value       = aws_route53_zone.k8gb.name_servers
}
