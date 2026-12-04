module "iam_assumable_role_admin" {
  source          = "terraform-aws-modules/iam/aws//modules/iam-role-for-service-accounts"
  version         = "6.12.0"
  name            = "external-dns-${var.cluster_name}"
  use_name_prefix = false

  oidc_providers = {
    eks = {
      provider_arn               = module.eks-cluster.oidc_provider_arn
      namespace_service_accounts = ["k8gb:k8gb-external-dns"]
    }
  }

  policies = {
    external-dns-route53 = aws_iam_policy.external-dns-route53.arn
  }
}

resource "aws_iam_policy" "external-dns-route53" {
  name        = "AllowExternalDNSUpdatesFor${var.cluster_name}"
  description = "Enable external-dns to update Route53"
  policy      = <<EOF
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Effect": "Allow",
            "Action": [
                "route53:ChangeResourceRecordSets"
            ],
            "Resource": [
                "arn:aws:route53:::hostedzone/*"
            ]
        },
        {
            "Effect": "Allow",
            "Action": [
                "route53:ListHostedZones",
                "route53:ListResourceRecordSets"
            ],
            "Resource": [
                "*"
            ]
        }
    ]
}
EOF
}

