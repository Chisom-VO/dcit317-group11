-- Sample data so the app isn't empty during development and the pilot.
-- Owner: backend (others can add real course codes here).
insert into public.departments (name) values
  ('Computer Science'),
  ('Information Technology')
on conflict (name) do nothing;

insert into public.courses (code, title, department_id, level, semester)
select v.code, v.title, d.id, v.level, v.semester
from (values
  ('DCIT317', 'ICT Project Management',         'Computer Science', 300, 1),
  ('DCIT301', 'Operating Systems',              'Computer Science', 300, 1),
  ('DCIT202', 'Mobile Application Development', 'Computer Science', 200, 2),
  ('DCIT101', 'Introduction to Computer Science','Computer Science', 100, 1)
) as v(code, title, dept, level, semester)
join public.departments d on d.name = v.dept
on conflict (code) do nothing;
