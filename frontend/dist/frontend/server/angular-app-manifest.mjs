
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: false,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "redirectTo": "/login",
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/login"
  },
  {
    "renderMode": 2,
    "route": "/forgot-password"
  },
  {
    "renderMode": 2,
    "route": "/register"
  },
  {
    "renderMode": 2,
    "route": "/registration-success"
  },
  {
    "renderMode": 2,
    "route": "/verification-code"
  },
  {
    "renderMode": 2,
    "route": "/reset-password"
  },
  {
    "renderMode": 2,
    "route": "/admin"
  },
  {
    "renderMode": 2,
    "route": "/admin/users"
  },
  {
    "renderMode": 2,
    "route": "/admin/logs"
  },
  {
    "renderMode": 2,
    "route": "/admin/attendance"
  },
  {
    "renderMode": 2,
    "route": "/admin/settings"
  },
  {
    "renderMode": 2,
    "route": "/admin/broadcasts"
  },
  {
    "renderMode": 2,
    "redirectTo": "/admin/admin/broadcasts",
    "route": "/admin/broadcast-hub"
  },
  {
    "renderMode": 2,
    "route": "/admin/analytics"
  },
  {
    "renderMode": 2,
    "route": "/lecturer"
  },
  {
    "renderMode": 2,
    "route": "/lecturer/schedule"
  },
  {
    "renderMode": 2,
    "route": "/lecturer/appointments"
  },
  {
    "renderMode": 2,
    "route": "/lecturer/history"
  },
  {
    "renderMode": 2,
    "route": "/lecturer/profile"
  },
  {
    "renderMode": 2,
    "route": "/student"
  },
  {
    "renderMode": 2,
    "route": "/student/book"
  },
  {
    "renderMode": 2,
    "route": "/student/history"
  },
  {
    "renderMode": 2,
    "route": "/student/appointments"
  },
  {
    "renderMode": 2,
    "redirectTo": "/student/student/appointments",
    "route": "/student/student-appointment"
  },
  {
    "renderMode": 2,
    "redirectTo": "/student/student/appointments",
    "route": "/student/student-appointments"
  },
  {
    "renderMode": 2,
    "route": "/student/profile"
  },
  {
    "renderMode": 2,
    "redirectTo": "/login",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 531, hash: '3289313267d3d5ea666ab109094444882d2b900ae493a880b841356fe8bac809', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1071, hash: '4a96f0ead7cc3f77522064d150aad1e254da43cfddf097439a14657d990e1ac6', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'login/index.html': {size: 25547, hash: '2ef6def1c249670481eda787182ac6deaa7f5946af9acb9096eb8bac91518b46', text: () => import('./assets-chunks/login_index_html.mjs').then(m => m.default)},
    'forgot-password/index.html': {size: 24695, hash: '0cc9ff69e5af436221a4c4aa3ac459dfb6bfae86ad630ab4a66702576d9d447a', text: () => import('./assets-chunks/forgot-password_index_html.mjs').then(m => m.default)},
    'reset-password/index.html': {size: 30512, hash: '5a42cb30c9f95c487c33f3eaf6de39e947c47407d94c20454b02561166ef325b', text: () => import('./assets-chunks/reset-password_index_html.mjs').then(m => m.default)},
    'admin/settings/index.html': {size: 74048, hash: 'd592c94e1b29245543e072bdeb07108ce2e0129d09a3febaa4feae6dd6f9b688', text: () => import('./assets-chunks/admin_settings_index_html.mjs').then(m => m.default)},
    'admin/index.html': {size: 98216, hash: '86aebe1543fe919be2207f38ab3bc82a0568687781eb7a6c8d8a925e259b6eed', text: () => import('./assets-chunks/admin_index_html.mjs').then(m => m.default)},
    'admin/analytics/index.html': {size: 88865, hash: '8bc3482c705a9a878b99549c4c07596180b0cd302e84ea2ba706edf75a29000c', text: () => import('./assets-chunks/admin_analytics_index_html.mjs').then(m => m.default)},
    'student/index.html': {size: 43195, hash: 'c07ff997eb3a8e665a7769cc79977f006b0358bb7c4e1ad58957a125b04693e8', text: () => import('./assets-chunks/student_index_html.mjs').then(m => m.default)},
    'lecturer/history/index.html': {size: 79844, hash: 'ca875dc435033b4def019bb487792f0e6ed7026fb839dddd57127ddb0fe44b58', text: () => import('./assets-chunks/lecturer_history_index_html.mjs').then(m => m.default)},
    'student/history/index.html': {size: 53702, hash: 'feea391377cd0315825e5d4fa5ff8a176e0bc15a0ecb35d2bcc7445f2af60a6b', text: () => import('./assets-chunks/student_history_index_html.mjs').then(m => m.default)},
    'registration-success/index.html': {size: 27185, hash: '135682726d56208165951b05e3a58a41c1c7725ae9305f55843a28ca792bec43', text: () => import('./assets-chunks/registration-success_index_html.mjs').then(m => m.default)},
    'student/profile/index.html': {size: 46432, hash: '4cf8fb29c1ecd3210bbe0ac2cf3f01074d636958ac851c5416529f8061782a1c', text: () => import('./assets-chunks/student_profile_index_html.mjs').then(m => m.default)},
    'admin/users/index.html': {size: 64291, hash: '195f70f658450c7a28c6ca41d6aa151827c6ff136556997a3e54c5f5113bf58f', text: () => import('./assets-chunks/admin_users_index_html.mjs').then(m => m.default)},
    'admin/attendance/index.html': {size: 69292, hash: '5e33e46b91add684d20a4d1fc3e04d29558a9fca0c0a19c526bb57b4c42719ce', text: () => import('./assets-chunks/admin_attendance_index_html.mjs').then(m => m.default)},
    'lecturer/profile/index.html': {size: 78007, hash: '277613d73d9260dd2572ef03b8e0c7a8ce1589a2a95ad4e9db6ce086796f4b78', text: () => import('./assets-chunks/lecturer_profile_index_html.mjs').then(m => m.default)},
    'student/appointments/index.html': {size: 53695, hash: 'a0d6f686b52d6eef3fedda6b89bfabaca3809cc1a135c29b8166da90595415fa', text: () => import('./assets-chunks/student_appointments_index_html.mjs').then(m => m.default)},
    'verification-code/index.html': {size: 25584, hash: '6c71c597567e9f6787de3558a462eeaed813922126b33961a5c749c64a109990', text: () => import('./assets-chunks/verification-code_index_html.mjs').then(m => m.default)},
    'admin/broadcasts/index.html': {size: 56548, hash: 'e0accad5e081940d791caa9da80fee0c364429a91112bfd6605c184b1c34e11b', text: () => import('./assets-chunks/admin_broadcasts_index_html.mjs').then(m => m.default)},
    'lecturer/schedule/index.html': {size: 73369, hash: 'cb9b45a7776a18af0c7ad167678fc19b2386605e6fc68bb25872670f2a2827f4', text: () => import('./assets-chunks/lecturer_schedule_index_html.mjs').then(m => m.default)},
    'lecturer/index.html': {size: 78840, hash: '3c124ecd545eb81e7c133d4bc348e6d11c2d37d0e16c6c1a5941ad2d6ed68557', text: () => import('./assets-chunks/lecturer_index_html.mjs').then(m => m.default)},
    'student/book/index.html': {size: 61830, hash: 'dfc49019b9d328534d220fd9c48af172d7fa3d92f584718a80cb8645602c90b7', text: () => import('./assets-chunks/student_book_index_html.mjs').then(m => m.default)},
    'admin/logs/index.html': {size: 76515, hash: 'ebbcea3ea7437ef160888e09c18e516fa028da52ae84f02d988ba61a935f6c85', text: () => import('./assets-chunks/admin_logs_index_html.mjs').then(m => m.default)},
    'lecturer/appointments/index.html': {size: 138607, hash: '8934d24e8148ac19dee705341619cdb0ff8f76eb10950e8d0a84bb03c438425e', text: () => import('./assets-chunks/lecturer_appointments_index_html.mjs').then(m => m.default)},
    'register/index.html': {size: 44330, hash: '08afeeea9bba3b1a21b8bd0c03d4b30ee53865f5bcb592e38d611df4109b7e8d', text: () => import('./assets-chunks/register_index_html.mjs').then(m => m.default)}
  },
};
