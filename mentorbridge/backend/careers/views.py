from rest_framework import generics, views, response, permissions
from .models import Career, CareerRecommendation
from .serializers import CareerSerializer

class CareerListView(generics.ListAPIView):
    queryset = Career.objects.all()
    serializer_class = CareerSerializer

class RecommendationView(views.APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        skills = request.data.get('skills', '').lower()
        interests = request.data.get('interests', '').lower()

        # Simple rule-based matching
        recommended_careers = set()

        # Get all careers to check against
        all_careers = Career.objects.all()

        for career in all_careers:
            # Check if any skill required by the career is in user skills
            # Assuming required_skills is a comma separated string
            required_skills = [s.strip().lower() for s in career.required_skills.split(',')]

            # Match logic: if user has any of the required skills
            # We check if the required skill is present in the user's input string
            if any(skill in skills for skill in required_skills):
                recommended_careers.add(career)

            # Also check if career title keywords are in interests
            if any(word in interests for word in career.title.lower().split()):
                 recommended_careers.add(career)

        # Fallback logic if no matches found: return all or top 3
        if not recommended_careers:
            # If no specific match, maybe return generic ones or all
            recommended_careers = list(all_careers[:3])
        else:
            recommended_careers = list(recommended_careers)

        # Save recommendation
        recommendation = CareerRecommendation.objects.create(
            user=request.user,
            input_skills=skills,
            input_interests=interests
        )
        recommendation.recommended_careers.set(recommended_careers)
        recommendation.save()

        serializer = CareerSerializer(recommended_careers, many=True)
        return response.Response(serializer.data)
