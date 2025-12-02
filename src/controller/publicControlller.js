const { getAllOpenInternships, getInternshipById } = require('../models/internship.model');

/**
 * @desc Get a list of all currently open internships
 * @route GET /api/public/internships
 * @access Public
 */
const getOpenInternships = async (req, res, next) => {
    try {
        const internships = await getAllOpenInternships();
        
        res.json(internships);

    } catch (error) {
        // Log the error but send a generic server error to the public user
        console.error("Error fetching open internships:", error.message);
        res.status(500);
        next(new Error("Could not retrieve internship listings. Please try again later."));
    }
};

/**
 * @desc Get details for a single internship by ID
 * @route GET /api/public/internships/:id
 * @access Public
 */
const getInternshipDetails = async (req, res, next) => {
    try {
        const internshipId = req.params.id;

        if (!internshipId || isNaN(internshipId)) {
            res.status(400);
            throw new Error("Invalid internship ID format.");
        }

        const internship = await getInternshipById(internshipId);

        if (!internship) {
            res.status(404);
            throw new Error(`Internship with ID ${internshipId} not found.`);
        }

        res.json(internship);

    } catch (error) {
        next(error);
    }
};

// Future functions: Search/Filter Internships, Get WBL Program Info

module.exports = {
    getOpenInternships,
    getInternshipDetails,
};