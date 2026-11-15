import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SidebarLect } from '../../shared/sidebar-lect/sidebar-lect';
import { LecturerProfileService } from '../../services/lecturer-profile.service';
import { ConsultationService } from '../../services/consultation.service';
import { LecturerNotificationService } from '../../services/lecturer-notification.service';

@Component({
  selector: 'app-lecturer-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, SidebarLect],
  templateUrl: './lecturer-profile.html',
  styleUrls: ['./lecturer-profile.css'],
})
export class LecturerProfileComponent implements OnInit {
  activeTab: string = 'PERSONAL';

  // Profile Data
  profile: any = null;
  showPhotoOptions: boolean = false;
  scheduleDerivedHours: string = '';

  // Consultation & Notification Preferences
  preferences = {
    emailNotifications: true,
    autoReminder24h: true,
    autoApproveFyp: false,
    blockNonWorkingDays: true,
    blockedDays: ['FRIDAY', 'SATURDAY'] as string[],
  };

  // Password Form State
  passwordForm = {
    current: '',
    newPass: '',
    confirmPass: '',
  };

  constructor(
    private router: Router,
    private lecturerProfileService: LecturerProfileService,
    private consultationService: ConsultationService,
    private lecturerNotificationService: LecturerNotificationService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadScheduleHours();
  }

  loadProfile(): void {
    this.lecturerProfileService.getMyProfile().subscribe({
      next: (data) => {
        console.log('PROFILE API RESPONSE:', data);

        this.profile = data;

        console.log('PROFILE AFTER ASSIGN:', this.profile);

        if (this.scheduleDerivedHours && (!this.profile.officeHours || !this.profile.officeHours.trim())) {
          this.profile.officeHours = this.scheduleDerivedHours;
        }

        const rawBlockedDays = data.blockedDays;
        let parsedBlockedDays: string[] = [];
        if (rawBlockedDays === 'NONE' || rawBlockedDays === '') {
          parsedBlockedDays = [];
        } else if (typeof rawBlockedDays === 'string') {
          parsedBlockedDays = rawBlockedDays
            .split(',')
            .map((d: string) => d.trim().toUpperCase())
            .filter((d: string) => d.length > 0 && d !== 'NONE');
        } else if (Array.isArray(rawBlockedDays)) {
          parsedBlockedDays = rawBlockedDays.filter((d: string) => d !== 'NONE');
        } else {
          parsedBlockedDays = ['FRIDAY', 'SATURDAY'];
        }

        this.preferences = {
          emailNotifications: data.emailNotifications ?? true,
          autoReminder24h: data.autoReminder24h ?? true,
          autoApproveFyp: data.autoApproveFyp ?? false,
          blockNonWorkingDays: data.blockNonWorkingDays ?? true,
          blockedDays: parsedBlockedDays,
        };

        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Failed to load lecturer profile:', error);
      },
    });
  }

  setTab(tab: string) {
    this.activeTab = tab;
    this.cdr.detectChanges();
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    // Maximum file size: 2MB
    if (file.size > 2 * 1024 * 1024) {
      alert('File is too large. Maximum size is 2MB.');
      return;
    }

    // Only allow image files
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }

    const reader = new FileReader();

    reader.onload = (e: any) => {
      this.profile.avatarUrl = e.target.result;

      // Save the profile, including the avatar, to the database
      this.lecturerProfileService.updateMyProfile(this.profile).subscribe({
        next: (data) => {
          this.profile = data;
          this.cdr.detectChanges();
          alert('Profile picture successfully updated!');
        },
        error: (error) => {
          console.error('Failed to save profile picture:', error);
          alert('Failed to save profile picture. Please try again.');
        },
      });
    };

    reader.readAsDataURL(file);
  }

  changeProfilePicture(): void {
    this.showPhotoOptions = false;
    this.cdr.detectChanges();

    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;

    fileInput?.click();
  }

  removeProfilePicture(): void {
    if (!this.profile?.avatarUrl) {
      return;
    }

    const confirmed = confirm('Are you sure you want to remove your profile picture?');

    if (!confirmed) {
      return;
    }

    this.profile.avatarUrl = null;

    this.lecturerProfileService.updateMyProfile(this.profile).subscribe({
      next: (data) => {
        this.profile = data;
        this.cdr.detectChanges();
        alert('Profile picture removed successfully!');
      },
      error: (error) => {
        console.error('Failed to remove profile picture:', error);
        alert('Failed to remove profile picture. Please try again.');
      },
    });
  }

  saveProfile(): void {
    if (!this.profile.user.fullName || !this.profile.user.email) {
      alert('Name and Email cannot be empty.');
      return;
    }

    this.lecturerProfileService.updateMyProfile(this.profile).subscribe({
      next: (data) => {
        this.profile = data;
        this.lecturerNotificationService.triggerRefresh();
        this.lecturerNotificationService.showToast(
          'Profile Updated',
          'Your profile details have been saved successfully.',
          'success'
        );
        this.cdr.detectChanges();
        alert('Profile information successfully updated!');
      },
      error: (error) => {
        console.error('Failed to update lecturer profile:', error);
        alert('Failed to update profile. Please try again.');
      },
    });
  }

  savePreferences(): void {
    console.log('Preferences before save:', this.preferences);

    this.profile.emailNotifications = this.preferences.emailNotifications;
    this.profile.autoReminder24h = this.preferences.autoReminder24h;
    this.profile.autoApproveFyp = this.preferences.autoApproveFyp;
    this.profile.blockNonWorkingDays = this.preferences.blockedDays.length > 0;
    this.profile.blockedDays = this.preferences.blockedDays.length > 0
      ? this.preferences.blockedDays.join(',')
      : 'NONE';

    this.lecturerProfileService.updateMyProfile(this.profile).subscribe({
      next: (data) => {
        this.profile = data;

        const rawBlockedDays = data.blockedDays;
        let parsedBlockedDays: string[] = [];
        if (rawBlockedDays === 'NONE' || rawBlockedDays === '') {
          parsedBlockedDays = [];
        } else if (typeof rawBlockedDays === 'string') {
          parsedBlockedDays = rawBlockedDays
            .split(',')
            .map((d: string) => d.trim().toUpperCase())
            .filter((d: string) => d.length > 0 && d !== 'NONE');
        } else if (Array.isArray(rawBlockedDays)) {
          parsedBlockedDays = rawBlockedDays.filter((d: string) => d !== 'NONE');
        } else {
          parsedBlockedDays = ['FRIDAY', 'SATURDAY'];
        }

        this.preferences = {
          emailNotifications: data.emailNotifications ?? true,
          autoReminder24h: data.autoReminder24h ?? true,
          autoApproveFyp: data.autoApproveFyp ?? false,
          blockNonWorkingDays: data.blockNonWorkingDays ?? true,
          blockedDays: parsedBlockedDays,
        };

        this.lecturerNotificationService.triggerRefresh();
        this.lecturerNotificationService.showToast(
          'Preferences Saved',
          'Consultation rules and notification preferences updated.',
          'success'
        );

        this.cdr.detectChanges();
        alert('Preference & Rules successfully updated!');
      },
      error: (error) => {
        console.error('Failed to update preferences:', error);
        alert('Failed to update preferences. Please try again.');
      },
    });
  }

  isDayBlocked(day: string): boolean {
    return this.preferences.blockedDays ? this.preferences.blockedDays.includes(day) : false;
  }

  toggleBlockedDay(day: string): void {
    if (!this.preferences.blockedDays) {
      this.preferences.blockedDays = [];
    }
    const idx = this.preferences.blockedDays.indexOf(day);
    if (idx > -1) {
      this.preferences.blockedDays.splice(idx, 1);
    } else {
      this.preferences.blockedDays.push(day);
    }
  }

  applyPreset(preset: 'SUN_THU' | 'MON_FRI' | 'NONE'): void {
    if (preset === 'SUN_THU') {
      this.preferences.blockedDays = ['FRIDAY', 'SATURDAY'];
    } else if (preset === 'MON_FRI') {
      this.preferences.blockedDays = ['SATURDAY', 'SUNDAY'];
    } else if (preset === 'NONE') {
      this.preferences.blockedDays = [];
    }
  }

  isPresetActive(preset: 'SUN_THU' | 'MON_FRI' | 'NONE'): boolean {
    const days = this.preferences.blockedDays || [];
    if (preset === 'SUN_THU') {
      return days.length === 2 && days.includes('FRIDAY') && days.includes('SATURDAY');
    }
    if (preset === 'MON_FRI') {
      return days.length === 2 && days.includes('SATURDAY') && days.includes('SUNDAY');
    }
    if (preset === 'NONE') {
      return days.length === 0;
    }
    return false;
  }

  updatePassword(): void {
    if (
      !this.passwordForm.current ||
      !this.passwordForm.newPass ||
      !this.passwordForm.confirmPass
    ) {
      alert('Please fill in all password fields.');
      return;
    }

    if (this.passwordForm.newPass !== this.passwordForm.confirmPass) {
      alert('New password and Confirmation do not match!');
      return;
    }

    this.lecturerProfileService
      .changePassword(this.passwordForm.current, this.passwordForm.newPass)
      .subscribe({
        next: (message) => {
          alert(message);

          this.passwordForm = {
            current: '',
            newPass: '',
            confirmPass: '',
          };
        },

        error: (error) => {
          console.error('Failed to update password:', error);

          if (error.error) {
            alert(error.error);
          } else {
            alert('Failed to update password. Please try again.');
          }
        },
      });
  }

  loadScheduleHours(): void {
    this.lecturerProfileService.getMySchedule().subscribe({
      next: (schedules) => {
        this.consultationService.getLecturerConsultations().subscribe({
          next: (consultations) => {
            this.scheduleDerivedHours = this.deriveOfficeHoursFromSchedule(schedules, consultations);
            if (
              this.profile &&
              (!this.profile.officeHours || !this.profile.officeHours.trim()) &&
              this.scheduleDerivedHours
            ) {
              this.profile.officeHours = this.scheduleDerivedHours;
            }
            this.cdr.detectChanges();
          },
          error: () => {
            this.scheduleDerivedHours = this.deriveOfficeHoursFromSchedule(schedules, []);
            if (
              this.profile &&
              (!this.profile.officeHours || !this.profile.officeHours.trim()) &&
              this.scheduleDerivedHours
            ) {
              this.profile.officeHours = this.scheduleDerivedHours;
            }
            this.cdr.detectChanges();
          },
        });
      },
      error: (error) => {
        console.warn('Failed to load schedule for office hours sync:', error);
      },
    });
  }

  deriveOfficeHoursFromSchedule(schedules: any[], consultations: any[] = []): string {
    if (!schedules || schedules.length === 0) return '';

    const dayOrder = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const shortDayMap: { [key: string]: string } = {
      Sunday: 'Sun',
      Monday: 'Mon',
      Tuesday: 'Tue',
      Wednesday: 'Wed',
      Thursday: 'Thu',
      Friday: 'Fri',
      Saturday: 'Sat',
    };

    const toMinutes = (timeStr: string): number => {
      if (!timeStr) return 0;
      const clean = timeStr.trim().toUpperCase();
      const isPM = clean.includes('PM');
      const isAM = clean.includes('AM');
      const parts = clean.replace(/AM|PM/g, '').trim().split(':');
      let h = parseInt(parts[0], 10) || 0;
      const m = parseInt(parts[1], 10) || 0;
      if (isPM && h < 12) h += 12;
      if (isAM && h === 12) h = 0;
      return h * 60 + m;
    };

    const fromMinutes = (mins: number): string => {
      let h = Math.floor(mins / 60);
      const m = mins % 60;
      const ampm = h >= 12 ? 'PM' : 'AM';
      h = h % 12 || 12;
      const mStr = m < 10 ? '0' + m : m.toString();
      return `${h}:${mStr} ${ampm}`;
    };

    // 1. Collect busy/class times from schedule per day
    const busyTimesByDay: { [day: string]: { start: number; end: number }[] } = {};
    for (const s of schedules) {
      const type = (s.slotType || s.type || '').toUpperCase();
      if (type === 'CLASS' || type === 'BUSY') {
        const rawDay = (s.dayOfWeek || s.day || '').trim();
        const matchedDay = dayOrder.find((d) => d.toLowerCase() === rawDay.toLowerCase()) || rawDay;
        if (!busyTimesByDay[matchedDay]) busyTimesByDay[matchedDay] = [];
        busyTimesByDay[matchedDay].push({
          start: toMinutes(s.startTime),
          end: toMinutes(s.endTime),
        });
      }
    }

    // 2. Collect booked student consultation appointments per day
    const activeConsultations = (consultations || []).filter((c) => {
      const st = (c.status || '').toUpperCase();
      return st === 'CONFIRMED' || st === 'PENDING' || st === 'UPCOMING' || st === 'RESCHEDULE_REQUEST';
    });

    const bookedAppointmentsByDay: { [day: string]: { start: number; end: number }[] } = {};
    for (const c of activeConsultations) {
      if (!c.scheduledDate || !c.scheduledTime) continue;
      const dObj = new Date(c.scheduledDate);
      if (isNaN(dObj.getTime())) continue;
      const dayName = dayOrder[dObj.getDay()];
      if (!bookedAppointmentsByDay[dayName]) bookedAppointmentsByDay[dayName] = [];
      const apptStart = toMinutes(c.scheduledTime);
      bookedAppointmentsByDay[dayName].push({
        start: apptStart,
        end: apptStart + 45,
      });
    }

    // 3. Process AVAILABLE schedule slots and find free non-clashing intervals
    const availableSlots = schedules.filter((s) => {
      const type = (s.slotType || s.type || '').toUpperCase();
      return type === 'AVAILABLE' || type.includes('CONSULTATION');
    });

    const freeSlots: { day: string; start: number; end: number; duration: number }[] = [];

    for (const slot of availableSlots) {
      const rawDay = (slot.dayOfWeek || slot.day || '').trim();
      const day = dayOrder.find((d) => d.toLowerCase() === rawDay.toLowerCase()) || rawDay;
      let slotStart = toMinutes(slot.startTime);
      let slotEnd = toMinutes(slot.endTime);
      if (slotEnd <= slotStart) continue;

      // Check clash with internal CLASS/BUSY slots
      const dayBusy = busyTimesByDay[day] || [];
      for (const b of dayBusy) {
        if (slotStart < b.end && slotEnd > b.start) {
          if (slotStart < b.start) {
            slotEnd = Math.min(slotEnd, b.start);
          } else {
            slotStart = Math.max(slotStart, b.end);
          }
        }
      }

      if (slotEnd <= slotStart + 15) continue;

      // Check clash with student booked consultations
      const dayBookings = bookedAppointmentsByDay[day] || [];
      let hasBookingClash = false;
      for (const bk of dayBookings) {
        if (slotStart < bk.end && slotEnd > bk.start) {
          hasBookingClash = true;
          break;
        }
      }

      if (!hasBookingClash) {
        freeSlots.push({
          day,
          start: slotStart,
          end: slotEnd,
          duration: slotEnd - slotStart,
        });
      }
    }

    // Sort by day order
    freeSlots.sort((a, b) => {
      const dayDiff = dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day);
      if (dayDiff !== 0) return dayDiff;
      return a.start - b.start;
    });

    // Pick exactly 2 date & time slots (distinct days preferred)
    const selectedSlots: { day: string; start: number; end: number }[] = [];
    const usedDays = new Set<string>();

    for (const fs of freeSlots) {
      if (!usedDays.has(fs.day)) {
        selectedSlots.push(fs);
        usedDays.add(fs.day);
        if (selectedSlots.length === 2) break;
      }
    }

    if (selectedSlots.length < 2) {
      for (const fs of freeSlots) {
        if (!selectedSlots.includes(fs)) {
          selectedSlots.push(fs);
          if (selectedSlots.length === 2) break;
        }
      }
    }

    // Format the 2 picked slots (e.g. "Mon: 9:00 AM - 10:00 AM, Wed: 2:30 PM - 5:30 PM")
    const resultParts: string[] = selectedSlots.map((s) => {
      const shortDay = shortDayMap[s.day] || s.day;
      return `${shortDay}: ${fromMinutes(s.start)} - ${fromMinutes(s.end)}`;
    });

    return resultParts.join(', ');
  }

  syncHoursFromSchedule(): void {
    if (this.scheduleDerivedHours) {
      if (!this.profile) return;
      this.profile.officeHours = this.scheduleDerivedHours;
      this.cdr.detectChanges();
      this.lecturerNotificationService.showToast(
        'Consultation Hours Synced',
        'Office consultation hours updated from your schedule free time. Click Save Changes to confirm.',
        'info'
      );
    } else {
      this.loadScheduleHours();
    }
  }

  formatTime12h(timeStr: string): string {
    if (!timeStr) return '';
    if (timeStr.includes('AM') || timeStr.includes('PM')) {
      return timeStr.trim();
    }
    const parts = timeStr.split(':');
    if (parts.length < 2) return timeStr;
    let h = parseInt(parts[0], 10);
    const m = parts[1];
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${m} ${ampm}`;
  }

  onLogout() {
    this.router.navigate(['/login']);
  }
}
