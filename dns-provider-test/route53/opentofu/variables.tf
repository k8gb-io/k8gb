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

variable "create_iam_user" {
  type        = bool
  description = "Whether to create the IAM user and Route 53 policy for ExternalDNS"
  default     = true
}

variable "iam_user_name" {
  type        = string
  description = "Name of the IAM user for ExternalDNS"
  default     = "externaldns"
}
