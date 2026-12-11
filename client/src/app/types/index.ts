export type UserRole = "STUDENT" | "CLIENT";

export type TaskCategory =
  | "PRESENTATION_DOCUMENTS"
  | "GRAPHIC_DESIGN"
  | "VIDEO_AUDIO"
  | "RESEARCH_INFORMATION"
  | "DATA_ENTRY"
  | "ADMINISTRATIVE_SUPPORT"
  | "DIGITAL_TECHNOLOGY"
  | "TRANSLATION_LOCALIZATION"
  | "SOCIAL_MEDIA_ECOMMERCE"
  | "CUSTOMER_SUPPORT"
  | "AI_DATA_EVALUATION"
  | "REAL_WORLD_COLLECTION";

export type TaskStatus = "OPEN" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export interface User {
  id: string;
  fullName: string;
  email: string;
  password?: string;
  role: UserRole;
  university?: string;
  skills?: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  category: TaskCategory;
  categoryLabel: string;
  budgetMin: number;
  budgetMax: number;
  deadline: string;
  deliverables: string[];
  requirements: string[];
  acceptanceCriteria: string[];
  clientId: string;
  clientName: string;
  status: TaskStatus;
  createdAt: string;
}

export interface Application {
  id: string;
  taskId: string;
  studentId: string;
  studentName: string;
  coverLetter: string;
  status: "PENDING" | "ACCEPTED" | "REJECTED";
  appliedAt: string;
}