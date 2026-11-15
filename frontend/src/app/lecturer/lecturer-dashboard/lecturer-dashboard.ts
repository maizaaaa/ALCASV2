import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { LecturerProfileService } from '../../services/lecturer-profile.service';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SidebarLect } from '../../shared/sidebar-lect/sidebar-lect';
import { ConsultationService, Consultation } from '../../services/consultation.service';
import { LecturerNotificationService } from '../../services/lecturer-notification.service';
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Component({
  selector: 'app-lecturer-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SidebarLect],
  templateUrl: './lecturer-dashboard.html',
  styleUrls: ['./lecturer-dashboard.css'],
})
export class LecturerDashboardComponent implements OnInit {
  // Quick Stats
  stats = {
    todayMeetings: 0,
    pendingRequests: 0,
    upcomingThisWeek: 0,
  };

  // Today's Schedule (Mix of classes and consultations)
  todaySchedule: any[] = [];
  todayClassCount = 0;
  todayConsultationCount = 0;

  // Pending Requests needing immediate action
  allAppointments: Consultation[] = [];
  pendingRequests: Consultation[] = [];

  // Modal State for Dashboard Approval
  showActionModal = false;
  selectedAppt: Consultation | null = null;
  approvalRoomNumber: string = 'Block A, Room BK-34';
  actionNotes: string = '';
  quickRooms: string[] = [
    'Block A, Room BK-34',
    'Lecturer Office BK-02',
    'Lab 2 (Software Lab)',
    'Seminar Room 1',
    'Webex Virtual Room',
  ];

  constructor(
    private router: Router,
    private consultationService: ConsultationService,
    private lecturerNotificationService: LecturerNotificationService,
    private lecturerProfileService: LecturerProfileService,
    private cdr: ChangeDetectorRef,
  ) {}

    lecturerName: string = '';
  officeLocation: string = '';

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    forkJoin({
      consultations: this.consultationService.getLecturerConsultations().pipe(
        catchError((err) => {
          console.error('FAILED TO LOAD DASHBOARD CONSULTATIONS:', err);
          return of([]);
        }),
      ),
      schedules: this.lecturerProfileService.getMySchedule().pipe(
        catchError((err) => {
          console.error('FAILED TO LOAD DASHBOARD SCHEDULES:', err);
          return of([]);
        }),
      ),
      profile: this.lecturerProfileService.getMyProfile().pipe(
        catchError((err) => {
          console.error('FAILED TO LOAD DASHBOARD PROFILE:', err);
          return of(null);
        }),
      ),
    }).subscribe({
      next: ({ consultations, schedules, profile }) => {
        console.log('DASHBOARD DATA LOADED:', { consultations, schedules, profile });

        if (profile?.user?.fullName) {
          this.lecturerName = profile.user.fullName;
        }
        if (profile?.officeRoom) {
          this.officeLocation = profile.officeRoom.trim();
        }

        this.allAppointments = consultations || [];
        this.pendingRequests = (consultations || []).filter(
          (consultation) => (consultation.status || '').toUpperCase() === 'PENDING',
        );
        this.stats.pendingRequests = this.pendingRequests.length;

        this.buildTodayScheduleAndStats(consultations || [], schedules || []);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('DASHBOARD DATA LOAD ERROR:', error);
      },
    });
  }

  buildTodayScheduleAndStats(consultations: Consultation[], schedules: any[]): void {
    const today = new Date();
    const todayString = today.toLocaleDateString('en-CA'); // "YYYY-MM-DD"
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayDayName = dayNames[today.getDay()]; // e.g. "Monday"

    // 1. Process Today's Classes from lecturer schedule
    const todayClassSlots = (schedules || []).filter((s: any) => {
      const day = (s.dayOfWeek || s.day || '').trim();
      const type = (s.slotType || s.type || '').toUpperCase();
      return day.toLowerCase() === todayDayName.toLowerCase() && type === 'CLASS';
    });

    const mappedClasses = todayClassSlots.map((s: any) => ({
      time: this.formatTimeRange(s.startTime, s.endTime),
      rawTime: s.startTime || '00:00:00',
      type: 'CLASS',
      title: s.title || 'Lecture Class',
      location: this.officeLocation ? `Faculty Lecture Hall (${this.officeLocation})` : 'Faculty Lecture Hall',
      status: 'SCHEDULED',
    }));

    // 2. Process Today's Busy/Meeting slots from lecturer schedule
    const todayBusySlots = (schedules || []).filter((s: any) => {
      const day = (s.dayOfWeek || s.day || '').trim();
      const type = (s.slotType || s.type || '').toUpperCase();
      return day.toLowerCase() === todayDayName.toLowerCase() && type === 'BUSY';
    });

    const mappedBusy = todayBusySlots.map((s: any) => ({
      time: this.formatTimeRange(s.startTime, s.endTime),
      rawTime: s.startTime || '00:00:00',
      type: 'BUSY',
      title: s.title || 'Meeting / Busy',
      location: 'Faculty Meeting Room',
      status: 'BUSY',
    }));

    // 3. Process Today's Active Consultations
    const activeConsultations = (consultations || []).filter((consultation) => {
      const isToday = consultation.scheduledDate === todayString;
      const status = (consultation.status || '').toUpperCase();
      return isToday && (status === 'CONFIRMED' || status === 'UPCOMING' || status === 'APPROVED');
    });

    const mappedConsultations = activeConsultations.map((consultation) => ({
      time: this.formatTime12h(consultation.scheduledTime),
      rawTime: consultation.scheduledTime || '00:00:00',
      type: 'CONSULTATION',
      title: consultation.studentName
        ? `${consultation.studentName} (${consultation.reason || 'Consultation'})`
        : consultation.reason || 'Student Consultation',
      location:
        consultation.location ||
        (consultation.consultationMode?.toUpperCase() === 'ONLINE'
          ? 'Online (Webex)'
          : this.officeLocation || 'Lecturer Office'),
      status: consultation.status,
    }));

    // Combine all events and sort by time
    this.todaySchedule = [...mappedClasses, ...mappedConsultations, ...mappedBusy].sort((a, b) =>
      a.rawTime.localeCompare(b.rawTime),
    );

    // Update Counts for the Meetings Today stat card
    this.todayClassCount = mappedClasses.length;
    this.todayConsultationCount = mappedConsultations.length;
    this.stats.todayMeetings = this.todayClassCount + this.todayConsultationCount;

    // 4. Calculate Upcoming This Week
    const startOfWeek = new Date(today);
    const day = startOfWeek.getDay();
    const diff = startOfWeek.getDate() - day + (day === 0 ? -6 : 1);
    startOfWeek.setDate(startOfWeek.getDate() + diff);
    startOfWeek.setHours(0, 0, 0, 0);

    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(endOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);

    const upcomingConsultationsCount = (consultations || []).filter((consultation) => {
      const st = (consultation.status || '').toUpperCase();
      if (st !== 'CONFIRMED' && st !== 'UPCOMING' && st !== 'APPROVED') {
        return false;
      }
      const consultationDate = new Date(
        `${consultation.scheduledDate}T${consultation.scheduledTime}`,
      );
      return consultationDate >= startOfWeek && consultationDate <= endOfWeek;
    }).length;

    const classSlotsCount = (schedules || []).filter(
      (s: any) => (s.slotType || s.type || '').toUpperCase() === 'CLASS',
    ).length;

    this.stats.upcomingThisWeek = upcomingConsultationsCount + classSlotsCount;
  }

  openApprovalModal(req: Consultation) {
    this.selectedAppt = req;
    this.actionNotes = '';
    if (req.consultationMode?.includes('Online')) {
      this.approvalRoomNumber = 'Webex Virtual Room';
    } else {
      this.approvalRoomNumber = 'Block A, Room BK-34';
    }
    this.showActionModal = true;
  }

  closeApprovalModal() {
    this.showActionModal = false;
    this.selectedAppt = null;
  }

  selectQuickRoom(room: string) {
    this.approvalRoomNumber = room;
  }

  confirmApprove(): void {
    if (!this.selectedAppt) return;

    if (!this.approvalRoomNumber || !this.approvalRoomNumber.trim()) {
      alert('Please specify a room number or venue for the appointment.');
      return;
    }

    const studentName = this.selectedAppt?.studentName || 'Student';

    // UPDATE THIS: Pass the 3 required arguments (id, location, remarks)
    this.consultationService
      .approveConsultation(
        this.selectedAppt.id,
        this.approvalRoomNumber.trim(),
        this.actionNotes ? this.actionNotes.trim() : '',
      )
      .subscribe({
        next: (response) => {
          console.log('DASHBOARD APPROVE RESPONSE:', response);
          this.lecturerNotificationService.triggerRefresh();
          this.lecturerNotificationService.showToast(
            'Consultation Approved',
            `Consultation with ${studentName} has been approved.`,
            'success'
          );
          alert(`Appointment approved successfully for ${studentName}.`);
          this.closeApprovalModal();
          this.loadDashboardData();
        },
        error: (error) => {
          console.error('DASHBOARD APPROVE FAILED:', error);
          alert(error?.error?.message || 'Failed to approve the appointment.');
        },
      });
  }

  rejectRequest(req: Consultation): void {
    const studentName = req.studentName || 'Student';
    const reason = prompt(
      `Please provide a reason for declining ${studentName}'s request (Required):`,
    );

    if (reason && reason.trim()) {
      this.consultationService.rejectConsultation(req.id, reason.trim()).subscribe({
        next: (response) => {
          console.log('DASHBOARD REJECT RESPONSE:', response);
          this.lecturerNotificationService.triggerRefresh();
          this.lecturerNotificationService.showToast(
            'Consultation Declined',
            `Consultation request from ${studentName} was declined.`,
            'info'
          );
          alert(`Appointment declined. Student notified with reason: "${reason.trim()}"`);

          this.loadDashboardData();
        },

        error: (error) => {
          console.error('DASHBOARD REJECT FAILED:', error);

          alert(error?.error?.message || 'Failed to decline the appointment.');
        },
      });
    } else if (reason !== null) {
      alert('Decline cancelled. Reason is required.');
    }
  }

  formatConsultationMode(modeStr?: string | null): string {
    if (!modeStr) return 'In-Person';
    const clean = modeStr.trim().toUpperCase().replace(/_/g, ' ');
    if (clean.includes('ONLINE') || clean.includes('WEBEX')) {
      return 'Online (Webex)';
    }
    return 'In-Person';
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

  formatTimeRange(start: string, end: string): string {
    const s = this.formatTime12h(start);
    const e = this.formatTime12h(end);
    if (s && e) return `${s} - ${e}`;
    return s || e || '';
  }

  onLogout() {
    this.router.navigate(['/login']);
  }
}

