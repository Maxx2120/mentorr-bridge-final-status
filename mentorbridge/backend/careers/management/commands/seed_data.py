from django.core.management.base import BaseCommand
from careers.models import Career
from mentors.models import Mentor

class Command(BaseCommand):
    help = 'Seeds the database with initial data'

    def handle(self, *args, **kwargs):
        self.stdout.write('Seeding data...')

        # Careers
        careers_data = [
            {
                "title": "Software Developer",
                "description": "Design and build software applications.",
                "required_skills": "python, java, javascript, coding, programming",
                "recommended_learning_roadmap": "1. Learn CS basics. 2. Learn a language (Python/Java). 3. Build projects. 4. Learn DSA.",
                "estimated_salary_range": "$70,000 - $150,000"
            },
            {
                "title": "Data Scientist",
                "description": "Analyze and interpret complex data to help organizations make better decisions.",
                "required_skills": "python, statistics, data analysis, machine learning, sql, data",
                "recommended_learning_roadmap": "1. Learn Statistics. 2. Learn Python/R. 3. Learn SQL. 4. Learn ML algorithms.",
                "estimated_salary_range": "$80,000 - $160,000"
            },
            {
                "title": "UI/UX Designer",
                "description": "Design user interfaces and user experiences for websites and apps.",
                "required_skills": "design, figma, adobe xd, prototyping, wireframing, html, css",
                "recommended_learning_roadmap": "1. Learn Design principles. 2. Learn tools (Figma). 3. Build portfolio.",
                "estimated_salary_range": "$60,000 - $130,000"
            },
            {
                "title": "Cybersecurity Specialist",
                "description": "Protect computer systems and networks from threats.",
                "required_skills": "security, network, linux, ethical hacking, cryptography",
                "recommended_learning_roadmap": "1. Learn Networking. 2. Learn Linux. 3. Learn Security fundamentals. 4. Certifications (CompTIA Security+).",
                "estimated_salary_range": "$75,000 - $140,000"
            },
            {
                "title": "Digital Marketer",
                "description": "Promote products or brands using digital channels.",
                "required_skills": "marketing, seo, social media, content creation, analytics",
                "recommended_learning_roadmap": "1. Learn Marketing basics. 2. Learn SEO/SEM. 3. Learn Social Media strategies.",
                "estimated_salary_range": "$50,000 - $100,000"
            }
        ]

        for data in careers_data:
            obj, created = Career.objects.update_or_create(title=data['title'], defaults=data)
            if created:
                self.stdout.write(f'Created career: {obj.title}')
            else:
                self.stdout.write(f'Updated career: {obj.title}')

        # Mentors
        mentors_data = [
            {
                "name": "Dr. Sharma",
                "profession": "AI Professor",
                "experience": "12 years",
                "skills": "AI, Machine Learning, Deep Learning, Research",
                "bio": "Specializing in AI research and education.",
                "profile_image": "https://randomuser.me/api/portraits/men/32.jpg",
                "rating": 4.9,
                "video_preview": "https://cdn.pixabay.com/video/2016/11/03/6190-190082725_tiny.mp4"
            },
            {
                "name": "Alice Johnson",
                "profession": "Senior Software Engineer",
                "experience": "8 years",
                "skills": "Python, Django, React, AWS",
                "bio": "Passionate about building scalable web applications and mentoring junior developers.",
                "profile_image": "https://randomuser.me/api/portraits/women/44.jpg",
                "rating": 4.8,
                "video_preview": "https://cdn.pixabay.com/video/2019/08/04/25732-353634065_tiny.mp4"
            },
            {
                "name": "Bob Smith",
                "profession": "Lead Data Scientist",
                "experience": "6 years",
                "skills": "Machine Learning, NLP, Python, TensorFlow",
                "bio": "Expert in AI and data analysis. I love helping students understand data.",
                "profile_image": "https://randomuser.me/api/portraits/men/86.jpg",
                "rating": 4.7,
                "video_preview": "https://cdn.pixabay.com/video/2019/04/23/23011-332483109_tiny.mp4"
            },
             {
                "name": "Carol Williams",
                "profession": "Product Designer",
                "experience": "5 years",
                "skills": "UI/UX, Figma, User Research",
                "bio": "Design is not just what it looks like, it's how it works. Let's chat about design.",
                "profile_image": "https://randomuser.me/api/portraits/women/65.jpg",
                "rating": 4.9,
                "video_preview": "https://cdn.pixabay.com/video/2020/05/25/40149-424930064_tiny.mp4"
            },
             {
                "name": "David Brown",
                "profession": "Cybersecurity Analyst",
                "experience": "7 years",
                "skills": "Network Security, Penetration Testing",
                "bio": "Helping you secure your future in cybersecurity.",
                "profile_image": "https://randomuser.me/api/portraits/men/22.jpg",
                "rating": 4.6,
                "video_preview": "https://cdn.pixabay.com/video/2020/01/22/31473-386827018_tiny.mp4"
            },
            {
                "name": "Sarah Davis",
                "profession": "Digital Marketing Manager",
                "experience": "9 years",
                "skills": "SEO, Content Strategy, Social Media",
                "bio": "Driving growth through digital channels.",
                "profile_image": "https://randomuser.me/api/portraits/women/28.jpg",
                "rating": 4.8,
                "video_preview": "https://cdn.pixabay.com/video/2019/07/04/24996-347514131_tiny.mp4"
            },
            {
                "name": "Michael Wilson",
                "profession": "Full Stack Developer",
                "experience": "4 years",
                "skills": "JavaScript, Node.js, React, MongoDB",
                "bio": "Building modern web applications from scratch.",
                "profile_image": "https://randomuser.me/api/portraits/men/54.jpg",
                "rating": 4.5,
                "video_preview": "https://cdn.pixabay.com/video/2016/06/02/3382-169222588_tiny.mp4"
            }
        ]

        for data in mentors_data:
            obj, created = Mentor.objects.update_or_create(name=data['name'], defaults=data)
            if created:
                self.stdout.write(f'Created mentor: {obj.name}')
            else:
                 self.stdout.write(f'Updated mentor: {obj.name}')

        self.stdout.write(self.style.SUCCESS('Successfully seeded data.'))
