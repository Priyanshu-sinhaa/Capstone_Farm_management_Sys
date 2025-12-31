from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse
from django.conf import settings
from django.conf.urls.static import static

def home(request):
    return JsonResponse({"message": "Welcome to MyFarm Backend API"})

urlpatterns = [
    path("admin/", admin.site.urls),
    path("", home),

    # API endpoints
    path("api/auth/", include("users.urls")),
    path("api/farms/", include("farms.urls")),
    path("api/ai/", include("ai_engine.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
