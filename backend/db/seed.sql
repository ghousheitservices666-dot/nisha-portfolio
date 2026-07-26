-- Sample data so the site has content immediately after setup.
-- Run: mysql -u root -p portfolio_db < db/seed.sql

INSERT INTO skills (name, category, proficiency, sort_order) VALUES
('Java', 'Languages', 4, 1),
('JavaScript', 'Languages', 4, 2),
('Python', 'Languages', 3, 3),
('Spring Boot', 'Backend', 3, 4),
('Node.js / Express', 'Backend', 4, 5),
('REST APIs', 'Backend', 4, 6),
('React', 'Frontend', 4, 7),
('HTML/CSS', 'Frontend', 4, 8),
('MySQL', 'Database', 4, 9),
('MongoDB', 'Database', 3, 10),
('Git & GitHub', 'Tools', 4, 11),
('Docker', 'Tools', 2, 12),
('Machine Learning basics', 'AI/ML', 3, 13),
('OpenCV / MediaPipe', 'AI/ML', 3, 14);

INSERT INTO projects (title, slug, summary, description, tech_stack, repo_url, live_url, featured, sort_order) VALUES
('Personal Portfolio Website', 'portfolio-website',
 'A full-stack portfolio with a React front end and an Express/MySQL API.',
 'Showcases projects and skills, pulling live data from a MySQL-backed REST API instead of hard-coded content.',
 'React,Node.js,Express,MySQL', 'https://github.com/your-username/portfolio-website', '', TRUE, 1),
('TrustNet', 'trustnet',
 'A scam and fake-account detection tool built with Python and machine learning.',
 'Flags suspicious accounts and scam patterns using an ML classifier, with a Streamlit front end and Supabase as the backing store.',
 'Python,Machine Learning,Streamlit,Supabase', 'https://github.com/your-username/trustnet', '', TRUE, 2),
('Focus Detection System', 'focus-detection-system',
 'A Java application that tracks attention/focus using computer vision.',
 'Uses OpenCV and MediaPipe for real-time face and gaze tracking to estimate a user''s focus level.',
 'Java,OpenCV,MediaPipe', 'https://github.com/your-username/focus-detection-system', '', FALSE, 3);
