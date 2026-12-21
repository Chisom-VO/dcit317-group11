// Fake data used until Supabase is connected. Shape matches the real tables
// in backend/supabase/migrations/001_schema.sql.
export const sampleCourses = [
  { code: 'DCIT317', title: 'ICT Project Management', department: 'Computer Science', level: 300, semester: 1 },
  { code: 'DCIT301', title: 'Operating Systems', department: 'Computer Science', level: 300, semester: 1 },
  { code: 'DCIT202', title: 'Mobile Application Development', department: 'Computer Science', level: 200, semester: 2 },
]

export const sampleResources = [
  { id: 'sample-1', title: 'Week 1 Lecture Slides', course_code: 'DCIT317', resource_type: 'slides', status: 'verified', file_size_bytes: 2400000, compressed_size_bytes: 600000 },
  { id: 'sample-2', title: '2024 Past Questions', course_code: 'DCIT317', resource_type: 'past_question', status: 'verified', file_size_bytes: 1200000, compressed_size_bytes: 300000 },
  { id: 'sample-3', title: 'Process Scheduling Notes', course_code: 'DCIT301', resource_type: 'notes', status: 'pending', file_size_bytes: 800000, compressed_size_bytes: null },
]
