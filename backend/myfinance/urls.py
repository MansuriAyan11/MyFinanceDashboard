from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from finance import views as finance_views
from reminders import views as reminders_views
from core.views import RegisterView, LoginView, MeView
from rest_framework_simplejwt.views import TokenRefreshView

router = DefaultRouter()
router.register('categories', finance_views.CategoryViewSet, basename='category')
router.register('transactions', finance_views.TransactionViewSet, basename='transaction')
router.register('reminders', reminders_views.ReminderViewSet, basename='reminder')

urlpatterns = [
    path('admin/', admin.site.urls),

    # FIX: The registration URL is now correctly named 'registration'
    path('api/auth/registration/', RegisterView.as_view(), name='auth_register'),
    path('api/auth/login/', LoginView.as_view(), name='token_obtain_pair'),
    path('api/auth/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('api/auth/me/', MeView.as_view(), name='me'),

    # FIX: Ensure other URLs are correct
    path('api/dashboard/summary/', finance_views.DashboardSummaryView.as_view(), name='dashboard-summary'),
    path('api/reports/monthly/', finance_views.MonthlySummaryView.as_view(), name='monthly-summary'),
    path('api/', include(router.urls)),
]