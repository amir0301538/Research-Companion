export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  fypRole: string;
  education: string;
  summary: string;
  responsibilities: string[];
  expertise: string[];
  image: string;
}

export interface CvMetadata {
  memberId: string;
  memberName: string;
  label: string;
  format: string;
  fileSize: number;
  fileName: string;
  sourceNote: string;
}

export interface ToastMessage {
  id: number;
  type: 'success' | 'error' | 'info';
  text: string;
}
