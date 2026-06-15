export interface Form {
  id: string
  title: string
  description: string | null
  slug: string
  fields: string
  successMessage: string | null
  submitButtonText: string | null
  isActive: boolean
}

export interface FormSubmission {
  id: string
  formId: string
  data: string
  isRead: boolean
  createdAt: string
}
