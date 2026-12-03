resource "aws_route53_zone" "k8gb" {
  name          = var.dns_zone_name
  force_destroy = true
}

resource "aws_iam_user" "externaldns" {
  count         = var.create_iam_user ? 1 : 0
  name          = var.iam_user_name
  force_destroy = true
}

resource "aws_iam_user_policy" "externaldns_route53" {
  count = var.create_iam_user ? 1 : 0
  name  = "externaldns-route53"
  user  = aws_iam_user.externaldns[0].name

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Action = [
          "route53:ChangeResourceRecordSets",
          "route53:ListResourceRecordSets",
        ]
        Resource = aws_route53_zone.k8gb.arn
      },
      {
        Effect = "Allow"
        Action = [
          "route53:ListHostedZones",
          "route53:ListHostedZonesByName",
          "route53:GetChange",
        ]
        Resource = "*"
      },
    ]
  })
}

output "zone_id" {
  description = "Route 53 Hosted Zone ID"
  value       = aws_route53_zone.k8gb.zone_id
}

output "name_servers" {
  description = "Authoritative Route 53 nameservers for the hosted zone"
  value       = aws_route53_zone.k8gb.name_servers
}

output "iam_user_name" {
  description = "IAM user created for ExternalDNS (null if create_iam_user is false)"
  value       = var.create_iam_user ? aws_iam_user.externaldns[0].name : null
}
