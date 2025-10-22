// Main application functionality - SIMPLIFIED AND WORKING
class LearningPlatform {
    constructor() {
        this.courses = [];
        this.enrolledCourses = [];
        this.userProgress = {
            coursesCompleted: 0,
            quizzesTaken: 0,
            flashcardsStudied: 0,
            quizScores: [],
            courseProgress: {}
        };
        this.init();
    }

    init() {
        console.log("Initializing Learning Platform...");
        this.loadCourses();
        this.loadProgress();
        this.updateProgressDisplay();
        this.setupEventListeners();
        this.renderCourses();
    }

    loadCourses() {
        console.log("Loading courses...");
        // Sample courses data
        this.courses = [
            {
                id: 1,
                title: "Web Development Fundamentals",
                description: "Learn HTML, CSS, and JavaScript basics",
                duration: "4 weeks",
                level: "Beginner",
                lessons: 12,
                progress: 0,
                completed: false,
                content: [
                    { title: "Introduction to HTML", type: "video", duration: "15 min" },
                    { title: "CSS Basics", type: "video", duration: "20 min" },
                    { title: "JavaScript Fundamentals", type: "interactive", duration: "25 min" },
                    { title: "Building Your First Website", type: "project", duration: "1 hour" }
                ]
            },
            {
                id: 2,
                title: "Python Programming",
                description: "Master Python programming concepts",
                duration: "6 weeks",
                level: "Intermediate",
                lessons: 18,
                progress: 0,
                completed: false,
                content: [
                    { title: "Python Syntax", type: "video", duration: "18 min" },
                    { title: "Data Structures", type: "video", duration: "22 min" },
                    { title: "Functions and Modules", type: "interactive", duration: "30 min" },
                    { title: "Final Project", type: "project", duration: "2 hours" }
                ]
            },
            {
                id: 3,
                title: "Data Structures & Algorithms",
                description: "Essential computer science concepts",
                duration: "8 weeks",
                level: "Advanced",
                lessons: 24,
                progress: 0,
                completed: false,
                content: [
                    { title: "Arrays and Linked Lists", type: "video", duration: "25 min" },
                    { title: "Sorting Algorithms", type: "interactive", duration: "35 min" },
                    { title: "Tree Structures", type: "video", duration: "28 min" },
                    { title: "Algorithm Challenges", type: "project", duration: "3 hours" }
                ]
            }
        ];
        console.log("Courses loaded:", this.courses.length);
    }

    renderCourses() {
        console.log("Rendering courses...");
        const coursesGrid = document.getElementById('coursesGrid');
        if (!coursesGrid) {
            console.error("Courses grid not found!");
            return;
        }

        coursesGrid.innerHTML = this.courses.map(course => {
            const isEnrolled = this.enrolledCourses.includes(course.id);
            const progress = this.userProgress.courseProgress[course.id]?.progress || 0;
            
            return `
                <div class="course-card ${isEnrolled ? 'enrolled' : ''}">
                    <h3>${course.title}</h3>
                    <p>${course.description}</p>
                    <div class="course-meta">
                        <span>📚 ${course.lessons} lessons</span>
                        <span>⏱️ ${course.duration}</span>
                        <span>🎯 ${course.level}</span>
                    </div>
                    ${isEnrolled ? `
                        <div class="course-progress-small">
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: ${progress}%"></div>
                            </div>
                            <span>${progress}% Complete</span>
                        </div>
                    ` : ''}
                    <div class="course-actions">
                        ${isEnrolled ? 
                            `<button class="course-btn continue-btn" onclick="learningPlatform.openCourse(${course.id})">
                                ${progress > 0 ? `Continue (${progress}%)` : 'Start Learning'}
                            </button>
                            <button class="course-btn view-progress-btn" onclick="learningPlatform.showCourseProgress(${course.id})">
                                View Progress
                            </button>` :
                            `<button class="course-btn enroll-btn" onclick="learningPlatform.enrollInCourse(${course.id})">
                                Enroll Now
                            </button>`
                        }
                    </div>
                </div>
            `;
        }).join('');
        console.log("Courses rendered successfully");
    }

    enrollInCourse(courseId) {
        console.log("Enrolling in course:", courseId);
        const course = this.courses.find(c => c.id === courseId);
        if (course && !this.enrolledCourses.includes(courseId)) {
            this.enrolledCourses.push(courseId);
            this.userProgress.courseProgress[courseId] = {
                progress: 0,
                completedLessons: [],
                startDate: new Date().toISOString()
            };
            
            this.saveProgress();
            this.renderCourses();
            this.showEnrollmentSuccess(course);
            this.updateProgressDisplay();
        }
    }

    showEnrollmentSuccess(course) {
        console.log("Showing enrollment success for:", course.title);
        // Create a success message
        const successMsg = document.createElement('div');
        successMsg.className = 'success-message';
        successMsg.innerHTML = `
            <div class="success-content">
                <h3>🎉 Successfully Enrolled!</h3>
                <p>You've enrolled in <strong>${course.title}</strong></p>
                <div class="success-actions">
                    <button class="course-btn start-learning-btn" onclick="learningPlatform.openCourse(${course.id})">
                        Start Learning Now
                    </button>
                    <button class="course-btn close-btn" onclick="this.parentElement.parentElement.remove()">
                        Close
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(successMsg);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            if (successMsg.parentElement) {
                successMsg.remove();
            }
        }, 5000);
    }

    openCourse(courseId) {
        console.log("Opening course:", courseId);
        const course = this.courses.find(c => c.id === courseId);
        if (course) {
            this.showCourseModal(course);
        }
    }

    showCourseModal(course) {
        console.log("Showing course modal for:", course.title);
        const progress = this.userProgress.courseProgress[course.id]?.progress || 0;
        
        const modal = document.createElement('div');
        modal.className = 'course-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${course.title}</h2>
                    <span class="close-modal" onclick="this.parentElement.parentElement.parentElement.remove()">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="course-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                        <span>${progress}% Complete</span>
                    </div>
                    
                    <div class="course-content">
                        <h3>Course Content</h3>
                        ${course.content.map((lesson, index) => {
                            const isCompleted = this.isLessonCompleted(course.id, index);
                            return `
                                <div class="lesson-item ${isCompleted ? 'completed' : ''}">
                                    <div class="lesson-info">
                                        <span class="lesson-type">${this.getLessonIcon(lesson.type)}</span>
                                        <div>
                                            <h4>${lesson.title}</h4>
                                            <span class="lesson-duration">${lesson.duration} • ${lesson.type}</span>
                                        </div>
                                    </div>
                                    <button class="lesson-btn" onclick="learningPlatform.startLesson(${course.id}, ${index})">
                                        ${isCompleted ? 'Review' : 'Start'}
                                    </button>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    startLesson(courseId, lessonIndex) {
        console.log("Starting lesson:", courseId, lessonIndex);
        const course = this.courses.find(c => c.id === courseId);
        const lesson = course.content[lessonIndex];
        
        this.showLessonContent(course, lesson, lessonIndex);
    }

    showLessonContent(course, lesson, lessonIndex) {
        console.log("Showing lesson content:", lesson.title);
        const modal = document.createElement('div');
        modal.className = 'lesson-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>${lesson.title}</h2>
                    <span class="close-modal" onclick="this.parentElement.parentElement.parentElement.remove()">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="lesson-header">
                        <span class="lesson-type-badge">${lesson.type}</span>
                        <span class="lesson-duration">${lesson.duration}</span>
                    </div>
                    
                    <div class="lesson-content">
                        ${this.generateLessonContent(lesson.type, lesson.title)}
                    </div>
                    
                    <div class="lesson-actions">
                        <button class="course-btn complete-btn" onclick="learningPlatform.completeLesson(${course.id}, ${lessonIndex})">
                            Mark as Complete
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    generateLessonContent(type, title) {
        console.log("Generating lesson content for type:", type);
        const content = {
            video: `
                <div class="video-placeholder">
                    <div class="video-player">
                        <div class="play-button">▶</div>
                        <p>Video: ${title}</p>
                        <p class="video-note">[Video player would be embedded here]</p>
                    </div>
                    <div class="video-description">
                        <h4>About this video:</h4>
                        <p>This video will teach you the fundamental concepts and practical applications of the topic.</p>
                    </div>
                </div>
            `,
            interactive: `
                <div class="interactive-content">
                    <h4>Interactive Exercise</h4>
                    <div class="exercise">
                        <p>Complete the following challenge:</p>
                        <div class="code-editor">
                            <pre>function solution() {\n    // Your code here\n    console.log("Complete this exercise!");\n}</pre>
                        </div>
                        <button class="course-btn" onclick="learningPlatform.submitExercise()">Submit Solution</button>
                    </div>
                </div>
            `,
            project: `
                <div class="project-content">
                    <h4>Project Instructions</h4>
                    <div class="project-description">
                        <p><strong>Objective:</strong> Build a complete project demonstrating your understanding of the concepts.</p>
                        <p><strong>Requirements:</strong></p>
                        <ul>
                            <li>Implement all core features</li>
                            <li>Write clean, documented code</li>
                            <li>Test your solution thoroughly</li>
                        </ul>
                        <div class="project-resources">
                            <h5>Resources:</h5>
                            <button class="resource-btn" onclick="alert('Starter files downloaded!')">Download Starter Files</button>
                            <button class="resource-btn" onclick="alert('Documentation opened!')">View Documentation</button>
                        </div>
                    </div>
                </div>
            `
        };
        
        return content[type] || '<p>Lesson content coming soon...</p>';
    }

    completeLesson(courseId, lessonIndex) {
        console.log("Completing lesson:", courseId, lessonIndex);
        if (!this.userProgress.courseProgress[courseId]) {
            this.userProgress.courseProgress[courseId] = { 
                completedLessons: [],
                progress: 0,
                startDate: new Date().toISOString()
            };
        }
        
        if (!this.userProgress.courseProgress[courseId].completedLessons.includes(lessonIndex)) {
            this.userProgress.courseProgress[courseId].completedLessons.push(lessonIndex);
            
            // Update course progress
            const course = this.courses.find(c => c.id === courseId);
            const progress = (this.userProgress.courseProgress[courseId].completedLessons.length / course.content.length) * 100;
            this.userProgress.courseProgress[courseId].progress = Math.round(progress);
            
            // Update the course object
            const courseIndex = this.courses.findIndex(c => c.id === courseId);
            this.courses[courseIndex].progress = Math.round(progress);
            
            // Check if course is completed
            if (progress === 100 && !this.courses[courseIndex].completed) {
                this.courses[courseIndex].completed = true;
                this.userProgress.coursesCompleted++;
                this.showCourseCompletion(course);
            }
            
            this.saveProgress();
            this.renderCourses();
            this.updateProgressDisplay();
            
            // Close the lesson modal
            const modal = document.querySelector('.lesson-modal');
            if (modal) modal.remove();
            
            alert(`Lesson completed! Progress: ${Math.round(progress)}%`);
        }
    }

    showCourseCompletion(course) {
        console.log("Showing course completion for:", course.title);
        const completionMsg = document.createElement('div');
        completionMsg.className = 'completion-message';
        completionMsg.innerHTML = `
            <div class="completion-content">
                <h3>🎓 Course Completed!</h3>
                <p>Congratulations! You've completed <strong>${course.title}</strong></p>
                <div class="completion-actions">
                    <button class="course-btn" onclick="learningPlatform.downloadCertificate(${course.id})">
                        Download Certificate
                    </button>
                    <button class="course-btn close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">
                        Close
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(completionMsg);
    }

    downloadCertificate(courseId) {
        const course = this.courses.find(c => c.id === courseId);
        alert(`🎉 Certificate downloaded for: ${course.title}\n\nCertificate ID: CERT-${courseId}-${Date.now()}\n\nIn a real application, this would generate a PDF certificate.`);
    }

    isLessonCompleted(courseId, lessonIndex) {
        return this.userProgress.courseProgress[courseId]?.completedLessons?.includes(lessonIndex) || false;
    }

    getLessonIcon(type) {
        const icons = {
            video: '🎥',
            interactive: '💻',
            project: '🚀'
        };
        return icons[type] || '📄';
    }

    showCourseProgress(courseId) {
        console.log("Showing course progress for:", courseId);
        const course = this.courses.find(c => c.id === courseId);
        const progress = this.userProgress.courseProgress[courseId] || { progress: 0, completedLessons: [], startDate: new Date().toISOString() };
        
        const modal = document.createElement('div');
        modal.className = 'progress-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h2>Progress - ${course.title}</h2>
                    <span class="close-modal" onclick="this.parentElement.parentElement.parentElement.remove()">&times;</span>
                </div>
                <div class="modal-body">
                    <div class="progress-stats-detailed">
                        <div class="progress-circle">
                            <div class="circle" style="background: conic-gradient(#2ecc71 ${progress.progress * 3.6}deg, #ecf0f1 0deg);">
                                <span>${progress.progress}%</span>
                            </div>
                        </div>
                        <div class="progress-details">
                            <p><strong>Started:</strong> ${new Date(progress.startDate).toLocaleDateString()}</p>
                            <p><strong>Lessons Completed:</strong> ${progress.completedLessons.length}/${course.content.length}</p>
                            <p><strong>Estimated Time:</strong> ${course.duration}</p>
                            <p><strong>Level:</strong> ${course.level}</p>
                        </div>
                    </div>
                    <div class="progress-actions">
                        <button class="course-btn" onclick="learningPlatform.openCourse(${courseId})">
                            Continue Learning
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    loadProgress() {
        console.log("Loading progress from localStorage...");
        const savedProgress = localStorage.getItem('learningProgress');
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            this.userProgress = progress;
            this.enrolledCourses = Object.keys(progress.courseProgress || {}).map(Number);
            
            // Update courses with progress data
            this.courses.forEach(course => {
                if (progress.courseProgress[course.id]) {
                    course.progress = progress.courseProgress[course.id].progress;
                    course.completed = course.progress === 100;
                }
            });
            console.log("Progress loaded:", this.userProgress);
        } else {
            console.log("No saved progress found");
        }
    }

    saveProgress() {
        console.log("Saving progress to localStorage...");
        localStorage.setItem('learningProgress', JSON.stringify(this.userProgress));
        console.log("Progress saved successfully");
    }

    updateProgressDisplay() {
        console.log("Updating progress display...");
        document.getElementById('coursesCompleted').textContent = this.userProgress.coursesCompleted;
        document.getElementById('quizzesTaken').textContent = this.userProgress.quizzesTaken;
        document.getElementById('flashcardsStudied').textContent = this.userProgress.flashcardsStudied;
        
        this.renderProgressChart();
    }

    renderProgressChart() {
        const ctx = document.getElementById('progressChart').getContext('2d');
        if (!ctx) {
            console.error("Progress chart canvas not found!");
            return;
        }

        const enrolledCount = this.enrolledCourses.length;
        const completedCount = this.userProgress.coursesCompleted;
        const inProgressCount = enrolledCount - completedCount;

        // Clear canvas
        ctx.clearRect(0, 0, 400, 200);

        // Draw simple progress bars instead of pie chart (more reliable)
        const barWidth = 100;
        const barSpacing = 30;
        const startX = 50;
        const maxHeight = 120;
        const baseY = 150;

        const data = [
            { label: 'Completed', value: completedCount, color: '#2ecc71' },
            { label: 'In Progress', value: inProgressCount, color: '#3498db' },
            { label: 'Not Started', value: this.courses.length - enrolledCount, color: '#ecf0f1' }
        ];

        data.forEach((item, index) => {
            const x = startX + (barWidth + barSpacing) * index;
            const height = (item.value / this.courses.length) * maxHeight;
            const y = baseY - height;

            // Draw bar
            ctx.fillStyle = item.color;
            ctx.fillRect(x, y, barWidth, height);

            // Draw label
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.fillText(item.label, x, baseY + 20);
            ctx.fillText(item.value.toString(), x + 40, baseY + 35);
        });

        // Draw chart title
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.fillText('Course Progress Overview', 120, 30);
    }

    setupEventListeners() {
        console.log("Setting up event listeners...");
        // Smooth scrolling for navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    submitExercise() {
        alert('✅ Exercise submitted successfully!\n\nIn a real application, this would validate your code and provide detailed feedback.');
    }
}

// Global functions
function startLearning() {
    document.getElementById('courses').scrollIntoView({ behavior: 'smooth' });
}

// Initialize the platform when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log("DOM loaded, initializing platform...");
    window.learningPlatform = new LearningPlatform();
});