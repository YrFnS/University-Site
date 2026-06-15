export interface MediaFile {
  id: string
  name: string
  url: string
  type: string
  mimeType: string
  size: number
  width: number | null
  height: number | null
  alt: string | null
  tags: string | null
  folderId: string | null
}
