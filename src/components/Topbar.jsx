<!-- ملف: coreapp/templates/includes/top_bar.html -->
<header class="top-bar">
  <!-- الجزء الأيسر: الشعار والقائمة -->
  <div class="top-bar-left">
    <a href="{% url 'home' %}" class="logo">
      <img src="/static/images/logo.png" alt="CyberAware Logo">
      <span>CyberAware</span>
    </a>
    
    <nav class="main-nav">
      <ul>
        <li><a href="{% url 'courses' %}" class="{% if request.path == '/courses/' %}active{% endif %}">الدورات</a></li>
        <li><a href="{% url 'challenges' %}" class="{% if request.path == '/challenges/' %}active{% endif %}">التحديات</a></li>
        <li><a href="{% url 'leaderboard' %}" class="{% if request.path == '/leaderboard/' %}active{% endif %}">المتصدرون</a></li>
      </ul>
    </nav>
  </div>

  <!-- الجزء الأيمن: أدوات المستخدم -->
  <div class="top-bar-right">
    {% if user.is_authenticated %}
      <!-- زر الإشعارات -->
      <div class="notification-dropdown">
        <button class="notification-btn">
          <i class="fas fa-bell"></i>
          {% if user.notifications.unread.count > 0 %}
            <span class="badge">{{ user.notifications.unread.count }}</span>
          {% endif %}
        </button>
        <div class="dropdown-content">
          {% for notification in user.notifications.all|slice:":5" %}
            <div class="notification-item {% if not notification.read %}unread{% endif %}">
              <p>{{ notification.message }}</p>
              <small>{{ notification.created_at|timesince }}</small>
            </div>
          {% empty %}
            <div class="empty">لا توجد إشعارات جديدة</div>
          {% endfor %}
          <a href="{% url 'notifications' %}" class="view-all">عرض الكل</a>
        </div>
      </div>

      <!-- صورة الملف الشخصي -->
      <div class="profile-dropdown">
        <button class="profile-btn">
          <img src="{{ user.profile.avatar.url|default:'/static/images/default-avatar.png' }}" alt="Profile" class="avatar">
          <span>{{ user.username }}</span>
          <i class="fas fa-chevron-down"></i>
        </button>
        <div class="dropdown-content">
          <div class="user-info">
            <img src="{{ user.profile.avatar.url|default:'/static/images/default-avatar.png' }}" alt="Profile">
            <div>
              <strong>{{ user.get_full_name }}</strong>
              <small>{{ user.role }}</small>
            </div>
          </div>
          <a href="{% url 'profile' %}"><i class="fas fa-user"></i> الملف الشخصي</a>
          <a href="{% url 'settings' %}"><i class="fas fa-cog"></i> الإعدادات</a>
          {% if user.is_superuser %}
            <a href="{% url 'admin:index' %}"><i class="fas fa-lock"></i> لوحة التحكم</a>
          {% endif %}
          <form action="{% url 'logout' %}" method="post">
            {% csrf_token %}
            <button type="submit"><i class="fas fa-sign-out-alt"></i> تسجيل الخروج</button>
          </form>
        </div>
      </div>
    {% else %}
      <div class="auth-buttons">
        <a href="{% url 'login' %}" class="btn btn-outline">تسجيل الدخول</a>
        <a href="{% url 'register' %}" class="btn btn-primary">إنشاء حساب</a>
      </div>
    {% endif %}
    
    <!-- زر الوضع الليلي -->
    <button id="darkModeToggle" class="dark-mode-toggle">
      <i class="fas fa-moon"></i>
    </button>
  </div>
</header>

<!-- ملف CSS -->
<style>
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: var(--header-bg);
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 3rem;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.2rem;
}

.logo img {
  height: 30px;
}

.main-nav ul {
  display: flex;
  gap: 1.5rem;
}

.main-nav a {
  color: var(--text-color);
  font-weight: 500;
  transition: color 0.3s;
}

.main-nav a.active {
  color: var(--primary-color);
  position: relative;
}

.main-nav a.active::after {
  content: '';
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: var(--primary-color);
}

.top-bar-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.notification-btn, .profile-btn {
  background: none;
  border: none;
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.notification-btn .badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background-color: var(--danger-color);
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 0.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

.dropdown-content {
  display: none;
  position: absolute;
  right: 0;
  background-color: var(--dropdown-bg);
  min-width: 280px;
  box-shadow: 0 8px 16px rgba(0,0,0,0.1);
  border-radius: 8px;
  padding: 1rem;
  z-index: 1;
}

.notification-dropdown:hover .dropdown-content,
.profile-dropdown:hover .dropdown-content {
  display: block;
}

.notification-item {
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-color);
}

.notification-item.unread {
  font-weight: bold;
}

.notification-item small {
  color: var(--text-muted);
  font-size: 0.8rem;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-bottom: 1rem;
  margin-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.user-info img {
  width: 50px;
  height: 50px;
}

.user-info div {
  display: flex;
  flex-direction: column;
}

.auth-buttons {
  display: flex;
  gap: 1rem;
}

.dark-mode-toggle {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.2rem;
  color: var(--text-color);
}

/* الوضع الليلي */
[data-theme="dark"] .top-bar {
  background-color: var(--header-bg-dark);
  box-shadow: 0 2px 10px rgba(0,0,0,0.3);
}
</style>

<!-- ملف JavaScript -->
<script>
// تبديل الوضع الليلي
document.getElementById('darkModeToggle').addEventListener('click', function() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
  this.innerHTML = `<i class="fas fa-${isDark ? 'moon' : 'sun'}"></i>`;
  
  // إرسال طلب لحفظ التفضيل في الجلسة (اختياري)
  fetch('{% url "toggle_dark_mode" %}', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-CSRFToken': '{{ csrf_token }}'
    },
    body: JSON.stringify({dark_mode: !isDark})
  });
});

// تحميل تفضيلات الوضع الليلي
if (localStorage.getItem('theme') === 'dark') {
  document.documentElement.setAttribute('data-theme', 'dark');
  document.getElementById('darkModeToggle').innerHTML = '<i class="fas fa-sun"></i>';
}
</script>
