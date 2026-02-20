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
            obj, created = Career.objects.get_or_create(title=data['title'], defaults=data)
            if created:
                self.stdout.write(f'Created career: {obj.title}')

        # Mentors
        mentors_data = [
            {
                "name": "Alice Johnson",
                "profession": "Senior Software Engineer",
                "experience": "8 years",
                "skills": "Python, Django, React, AWS",
                "bio": "Passionate about building scalable web applications and mentoring junior developers."
            },
            {
                "name": "Bob Smith",
                "profession": "Lead Data Scientist",
                "experience": "6 years",
                "skills": "Machine Learning, NLP, Python, TensorFlow",
                "bio": "Expert in AI and data analysis. I love helping students understand data."
            },
             {
                "name": "Carol Williams",
                "profession": "Product Designer",
                "experience": "5 years",
                "skills": "UI/UX, Figma, User Research",
                "bio": "Design is not just what it looks like, it's how it works. Let's chat about design."
            },
             {
                "name": "David Brown",
                "profession": "Cybersecurity Analyst",
                "experience": "7 years",
                "skills": "Network Security, Penetration Testing",
                "bio": "Helping you secure your future in cybersecurity."
            }
        ]

        for data in mentors_data:
            obj, created = Mentor.objects.get_or_create(name=data['name'], defaults=data)
            if created:
                self.stdout.write(f'Created mentor: {obj.name}')

        self.stdout.write(self.style.SUCCESS('Successfully seeded data.'))
