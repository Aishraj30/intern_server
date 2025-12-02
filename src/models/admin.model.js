const { executeQuery } = require('../config/db');

/**
 * Retrieves all student user and profile data.
 */
async function getAllStudents() {
    const sql = `
        SELECT 
            u.user_id, u.email, u.is_active,
            sp.first_name, sp.last_name, sp.education_level, sp.skills, sp.resume_path
        FROM Users u
        JOIN Student_Profiles sp ON u.user_id = sp.user_id
        WHERE u.user_role = 'student'
        ORDER BY u.user_id DESC
    `;
    return executeQuery(sql);
}

/**
 * Retrieves all company user and profile data.
 */
async function getAllCompanies() {
    const sql = `
        SELECT 
            u.user_id, u.email, u.is_active,
            cp.company_id, cp.company_name, cp.industry, cp.city
        FROM Users u
        JOIN Company_Profiles cp ON u.user_id = cp.user_id
        WHERE u.user_role = 'company'
        ORDER BY u.user_id DESC
    `;
    return executeQuery(sql);
}

/**
 * Retrieves a detailed view of a single applicant, including profile and application status.
 */
async function getApplicantDetails(applicationId) {
    const sql = `
        SELECT 
            a.application_id, a.status AS application_status, a.application_date,
            u.user_id AS student_user_id, u.email AS student_email,
            sp.first_name, sp.last_name, sp.education_level, sp.skills, sp.resume_path, sp.experience,
            i.internship_id, i.title AS internship_title, i.description AS internship_description,
            cp.company_name
        FROM Applications a
        JOIN Student_Profiles sp ON a.student_id = sp.user_id
        JOIN Users u ON u.user_id = sp.user_id
        JOIN Internships i ON a.internship_id = i.internship_id
        JOIN Company_Profiles cp ON i.company_id = cp.company_id
        WHERE a.application_id = ?
    `;
    const results = await executeQuery(sql, [applicationId]);
    return results[0];
}

/**
 * Retrieves all internship posts (including drafts/closed).
 */
async function getAllInternshipPosts() {
    const sql = `
        SELECT 
            i.internship_id, i.title, i.status, i.post_date, i.duration,
            cp.company_name, cp.company_id
        FROM Internships i
        JOIN Company_Profiles cp ON i.company_id = cp.company_id
        ORDER BY i.post_date DESC
    `;
    return executeQuery(sql);
}

/**
 * Toggles the 'is_active' status of any user.
 */
async function toggleUserStatus(userId, isActive) {
    const sql = `
        UPDATE Users
        SET is_active = ?
        WHERE user_id = ?
    `;
    const results = await executeQuery(sql, [isActive, userId]);
    return results.affectedRows;
}

module.exports = {
    getAllStudents,
    getAllCompanies,
    getApplicantDetails,
    getAllInternshipPosts,
    toggleUserStatus,
};