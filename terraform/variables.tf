variable "region" {
  description = "Región de AWS"
  type        = string
  default     = "us-east-1"
}

variable "env" {
  description = "Ambiente: dev o prod"
  type        = string

  validation {
    condition     = contains(["dev", "prod"], var.env)
    error_message = "env debe ser dev o prod."
  }
}

variable "bucket_name" {
  description = "Nombre único del bucket S3"
  type        = string
}
