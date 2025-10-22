// Course Management Utilities
class CourseManager {
    constructor() {
        console.log("Course Manager initialized");
    }

    // Utility method to calculate time spent
    calculateTimeSpent(courseId) {
        const progress = window.learningPlatform.userProgress.courseProgress[courseId];
        if (!progress || !progress.startDate) return "0 minutes";
        
        const start = new Date(progress.startDate);
        const now = new Date();
        const diffMinutes = Math.floor((now - start) / (1000 * 60));
        
        if (diffMinutes < 60) return `${diffMinutes} minutes`;
        const hours = Math.floor(diffMinutes / 60);
        return `${hours} hours`;
    }

    // Get recommended next course
    getRecommendedCourse() {
        const completedCourses = window.learningPlatform.courses.filter(c => c.completed);
        if (completedCourses.length === 0) {
            return window.learningPlatform.courses[0];
        }
        
        // Simple logic: recommend next course in sequence
        const lastCompletedId = Math.max(...completedCourses.map(c => c.id));
        const nextCourse = window.learningPlatform.courses.find(c => c.id === lastCompletedId + 1);
        
        return nextCourse || window.learningPlatform.courses[0];
    }
}

// Initialize when ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.courseManager = new CourseManager();
    });
} else {
    window.courseManager = new CourseManager();
}