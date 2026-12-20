output "bucket_name" {
  description = "Va en la variable S3_BUCKET de GitHub"
  value       = aws_s3_bucket.site.bucket
}

output "cloudfront_id" {
  description = "Va en la variable CLOUDFRONT_ID de GitHub"
  value       = aws_cloudfront_distribution.site.id
}

output "url" {
  description = "Dirección del sitio"
  value       = "https://${aws_cloudfront_distribution.site.domain_name}"
}
