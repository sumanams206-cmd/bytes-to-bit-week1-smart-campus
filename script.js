document.addEventListener("DOMContentLoaded", function () {

  // ---------------- REGISTER ----------------
  const registerForm = document.getElementById("registerForm");

  if (registerForm) {
    registerForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("regName").value.trim();
      const department = document.getElementById("regDepartment").value;
      const password = document.getElementById("regPassword").value;
      const confirmPassword = document.getElementById("regConfirmPassword").value;
      const message = document.getElementById("registerMessage");

      if (!name || !department || !password || !confirmPassword) {
        message.textContent = "Please fill all fields.";
        message.className = "message error";
        return;
      }

      if (password !== confirmPassword) {
        message.textContent = "Passwords do not match.";
        message.className = "message error";
        return;
      }

      let users = [];

      try {
        users = JSON.parse(localStorage.getItem("smartCampusUsers")) || [];
      } catch (error) {
        users = [];
      }

      const userExists = users.some(function (user) {
        return user.name.toLowerCase() === name.toLowerCase();
      });

      if (userExists) {
        message.textContent = "This name is already registered. Please login.";
        message.className = "message error";
        return;
      }

      users.push({
        name: name,
        department: department,
        password: password
      });

      try {
        localStorage.setItem("smartCampusUsers", JSON.stringify(users));

        localStorage.setItem("smartCampusCurrentUser", JSON.stringify({
          name: name,
          department: department
        }));
      } catch (error) {
        message.textContent = "Browser storage is blocked.";
        message.className = "message error";
        return;
      }

      window.location.href = "dashboard.html";
    });
  }

  // ---------------- LOGIN ----------------
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("loginName").value.trim();
      const password = document.getElementById("loginPassword").value;
      const message = document.getElementById("loginMessage");

      let users = [];

      try {
        users = JSON.parse(localStorage.getItem("smartCampusUsers")) || [];
      } catch (error) {
        users = [];
      }

      const validUser = users.find(function (user) {
        return user.name.toLowerCase() === name.toLowerCase() &&
               user.password === password;
      });

      if (!validUser) {
        message.textContent = "Invalid name or password.";
        message.className = "message error";
        return;
      }

      try {
        localStorage.setItem("smartCampusCurrentUser"
          ,JSON.stringify({
            name: validUser.name,
            department: validUser.department}));
          } catch (error){
            message.textContent = "Browser storage is blocked.";
            message.className = "message error";
            return;
          }
          //open dashboard after successful login
          window.location.href= "dashboard.html";
        });
      }
});

  // ---------------- DASHBOARD ----------------
 const userName = document.getElementById("userName");
  const userDepartment = document.getElementById("userDepartment");
  const logoutBtn = document.getElementById("logoutBtn");

  if (userName && userDepartment) {
    let currentUser = null;

    try {
      currentUser = JSON.parse(localStorage.getItem("smartCampusCurrentUser"));
    } catch (error) {
      currentUser = null;
    }

    if (!currentUser) {
      window.location.href = "login.html";
    } else {
      userName.textContent = currentUser.name;
      userDepartment.textContent = currentUser.department;
    }
  }

  const monthSelect = document.getElementById("monthSelect");
  const departmentSelect = document.getElementById("departmentSelect");
  const showDetailsBtn = document.getElementById("showDetailsBtn");

  const announcementList = document.getElementById("announcementList");
  const eventList = document.getElementById("eventList");

  const selectedMonth = document.getElementById("selectedMonth");
  const selectedDepartment = document.getElementById("selectedDepartment");
  const selectedMonthEvent = document.getElementById("selectedMonthEvent");
  const selectedDepartmentEvent = document.getElementById("selectedDepartmentEvent");

  const monthNames = {
    january: "January",
    february: "February",
    march: "March",
    april: "April",
    may: "May",
    june: "June",
    july: "July",
    august: "August",
    september: "September",
    october: "October",
    november: "November",
    december: "December"
  };

  const campusData = {
    january: {
      announcements: [
        "New semester classes and timetable will begin this month.",
        "Submit the first internal assignment before the deadline.",
        "Library books must be returned before the monthly review.",
        "Attendance below 75% may affect examination eligibility.",
        "Students must follow college discipline rules on campus."
      ],
      events: [
        "Department Orientation Program",
        "Inter-Class Quiz Competition",
        "Sports Selection Trials",
        "Technical Workshop",
        "College Cultural Evening"
      ]
    },
    february: {
      announcements: [
        "Internal examination schedule will be released this month.",
        "Submit pending practical records and assignments.",
        "Parent-teacher meeting will be conducted this month.",
        "Library clearance is required before examinations.",
        "Students must maintain discipline during examination days."
      ],
      events: [
        "Annual Sports Meet",
        "Science and Technology Exhibition",
        "Group Discussion Competition",
        "Career Guidance Seminar",
        "College Festival"
      ]
    },
    march: {
      announcements: [
        "Final examination timetable will be announced this month.",
        "Project and assignment submissions must be completed.",
        "Students should collect hall tickets from the office.",
        "Extra classes will be conducted for exam preparation.",
        "College discipline rules apply during final examinations."
      ],
      events: [
        "Annual College Day",
        "Cultural Dance Competition",
        "Poster Presentation",
        "Technical Quiz",
        "Farewell Program"
      ]
    },
    april: {
      announcements: [
        "Final examinations will begin this month.",
        "Students must carry hall tickets and college ID cards.",
        "Library and laboratory clearance must be completed.",
        "Results will be announced after evaluation.",
        "Maintain discipline inside the examination hall."
      ],
      events: [
        "Farewell Ceremony",
        "Alumni Interaction Program",
        "Placement Readiness Workshop",
        "Cultural Night",
        "Department Exhibition"
      ]
    },
    may: {
      announcements: [
        "Summer vacation begins after final examinations.",
        "Students can apply for summer internship programs.",
        "Revaluation applications will open this month.",
        "Results will be published on the college portal.",
        "College office timings may change during vacation."
      ],
      events: [
        "Summer Internship Orientation",
        "Skill Development Workshop",
        "Online Learning Program",
        "Alumni Meet",
        "Community Service Activity"
      ]
    },
    june: {
      announcements: [
        "New academic year admission process begins.",
        "Returning students must complete re-registration.",
        "New timetable will be announced after admissions.",
        "Students must update their contact details.",
        "College discipline rules apply from the first day."
      ],
      events: [
        "Freshers Welcome Program",
        "Department Introduction Session",
        "Sports Registration",
        "Club Membership Drive",
        "Orientation Workshop"
      ]
    },
    july: {
      announcements: [
        "Regular classes begin for the new semester.",
        "Students must collect ID cards and library cards.",
        "First assignment submission date will be announced.",
        "Attendance monitoring starts from this month.",
        "Students must follow the college dress code."
      ],
      events: [
        "Freshers Party",
        "Department Association Inauguration",
        "Coding Workshop",
        "Sports Practice Camp",
        "Guest Lecture"
      ]
    },
    august: {
      announcements: [
        "First internal assessment will be conducted this month.",
        "Assignment and seminar topics will be allotted.",
        "Library new book collection is available.",
        "Students must attend department meetings.",
        "College discipline will be monitored strictly."
      ],
      events: [
        "Independence Day Celebration",
        "Technical Paper Presentation",
        "Group Discussion Competition",
        "Sports Tournament",
        "Cultural Competition"
      ]
    },
    september: {
      announcements: [
        "Second internal examination schedule will be announced.",
        "Project work progress must be submitted.",
        "Students must complete pending practical work.",
        "Parent-teacher meeting will be conducted.",
        "Maintain discipline during internal examinations."
      ],
      events: [
        "Teachers Day Celebration",
        "Technical Quiz Competition",
        "Poster Making Competition",
        "Sports Championship",
        "Career Awareness Program"
      ]
    },
    october: {
      announcements: [
        "Semester examination preparation will begin.",
        "Students must submit all pending assignments.",
        "Practical examination dates will be announced.",
        "Library books must be returned before exams.",
        "Discipline rules apply during examination preparation."
      ],
      events: [
        "College Fest",
        "Cultural Dance Competition",
        "Music Competition",
        "Technical Exhibition",
        "Sports Finals"
      ]
    },
    november: {
      announcements: [
        "Semester final examinations may begin this month.",
        "Hall tickets will be issued to eligible students.",
        "Students must check the examination timetable daily.",
        "Library and laboratory clearance is mandatory.",
        "Maintain discipline inside the examination hall."
      ],
      events: [
        "Children's Day Celebration",
        "National Education Day Program",
        "Quiz Competition",
        "Cultural Program",
        "Department Seminar"
      ]
    },
    december: {
      announcements: [
        "Semester results and revaluation details will be announced.",
        "Winter vacation dates will be announced soon.",
        "Students must complete course feedback forms.",
        "Next semester registration will begin this month.",
        "College discipline rules apply during vacation activities."
      ],
      events: [
        "Christmas Celebration",
        "Annual Sports Day",
        "Cultural Night",
        "Workshop on New Technologies",
        "New Year Celebration"
      ]
    }
  };

  function showMonthlyDetails() {
    const monthKey = monthSelect.value;
    const department = departmentSelect.value;

    const monthName = monthNames[monthKey];

    selectedMonth.textContent = monthName;
    selectedDepartment.textContent = department;
    selectedMonthEvent.textContent = monthName;
    selectedDepartmentEvent.textContent = department;

    const monthData = campusData[monthKey];

    announcementList.innerHTML = "";
    eventList.innerHTML = "";

    monthData.announcements.forEach(function (text) {
      const card = document.createElement("div");
      card.className = "info-card";

      const title = document.createElement("h3");
      title.textContent = department + " Announcement";

      const details = document.createElement("p");
      details.textContent = text;

      card.appendChild(title);
      card.appendChild(details);

      announcementList.appendChild(card);
    });

    monthData.events.forEach(function (text) {
      const card = document.createElement("div");
      card.className = "info-card";

      const title = document.createElement("h3");
      title.textContent = department + " Event";

      const details = document.createElement("p");
      details.textContent = text;

      card.appendChild(title);
      card.appendChild(details);

      eventList.appendChild(card);
    });
  }

  if (showDetailsBtn) {
    showDetailsBtn.addEventListener("click", showMonthlyDetails);
    showMonthlyDetails();
  }

  // ---------------- LOGOUT ----------------
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      localStorage.removeItem("smartCampusCurrentUser");
      window.location.href = "index.html";
    });
  }
