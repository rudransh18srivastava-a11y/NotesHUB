export type MaterialCategory = 'Notes' | 'Question Paper' | 'Assignment' | 'Study Material'

export interface UserProfile {
  uid: string
  name: string
  email: string
  college: string
  course: string
  semester: string
  profileImage: string
  createdAt: unknown
  role?: 'student' | 'admin'
}

export interface Material {
  id: string
  title: string
  description: string
  subject: string
  semester: string
  unit: string
  category: MaterialCategory
  tags: string[]
  fileUrl: string
  fileName: string
  uploaderId: string
  uploaderName: string
  downloads: number
  likes: number
  createdAt: unknown
  status: 'approved' | 'pending' | 'rejected'
}
