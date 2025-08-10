from django.db import models
from django.conf import settings
from datetime import date
from dateutil.relativedelta import relativedelta


FREQ = (
    ('daily', 'Daily'),
    ('weekly', 'Weekly'),
    ('monthly', 'Monthly'),
    ('yearly', 'Yearly'),
)


class Reminder(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='reminders')
    title = models.CharField(max_length=128)
    amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    frequency = models.CharField(max_length=7, choices=FREQ)
    start_date = models.DateField()
    active = models.BooleanField(default=True)

    class Meta:
        ordering = ['start_date', 'id']

    def __str__(self):
        return f"{self.title} ({self.frequency})"

    def next_due(self, today=None):
        if not self.active:
            return None
        today = today or date.today()
        d = self.start_date
        if d >= today:
            return d
        # compute the first occurrence >= today
        if self.frequency == 'daily':
            delta_days = (today - d).days
            return d + relativedelta(days=delta_days)
        if self.frequency == 'weekly':
            weeks = (today - d).days // 7
            candidate = d + relativedelta(weeks=weeks)
            return candidate if candidate >= today else candidate + relativedelta(weeks=1)
        if self.frequency == 'monthly':
            months = (today.year - d.year) * 12 + (today.month - d.month)
            candidate = d + relativedelta(months=months)
            return candidate if candidate >= today else candidate + relativedelta(months=1)
        if self.frequency == 'yearly':
            years = today.year - d.year
            candidate = d + relativedelta(years=years)
            return candidate if candidate >= today else candidate + relativedelta(years=1)
        return None
