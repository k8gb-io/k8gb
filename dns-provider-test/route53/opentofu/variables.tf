variable "dns_zone_name" {
  type        = string
  description = "Name of the Route 53 DNS hosted zone"
  default     = "k8gb.io"
}

variable "aws_region" {
  type        = string
  description = "AWS region for the provider"
  default     = "eu-central-1"
}
