const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  weekDuration: String,
  department: String,
  sections: {
    generalPoints: { type: [{ point: String }], default: [] },

    facultyJoined: { type: [{ name: String, designation: String, joiningDate: String, relievingDate: String }], default: [] },

    facultyAchievements: { type: [{ name: String, achievement: String, date: String }], default: [] },

    studentAchievements: { type: [{ name: String, rollNo: String, achievement: String, date: String }], default: [] },

    departmentAchievements: { type: [{ details: String, date: String }], default: [] },

    facultyEvents: { type: [{ eventName: String, resourcePerson: String, coordinator: String, facultyCount: Number, fromDate: String, toDate: String }], default: [] },

    studentEvents: { type: [{ eventName: String, resourcePerson: String, coordinator: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },

    nonTechnicalEvents: { type: [{ eventName: String, resourcePerson: String, coordinator: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },

    industryVisits: { type: [{ industryName: String, coordinator: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },

    hackathons: { type: [{ eventName: String, conductedBy: String, mentor: String, studentCount: Number, fromDate: String, toDate: String }], default: [] },

    facultyFDP: { type: [{ facultyName: String, workshopName: String, organizedBy: String, fromDate: String, toDate: String }], default: [] },

    facultyVisits: { type: [{ facultyName: String, location: String, fromDate: String, toDate: String }], default: [] },

    patents: { type: [{ facultyName: String, title: String, applicationNo: String, publicationDate: String }], default: [] },

    vedicStudents: { type: [{ programName: String, studentCount: Number, fromDate: String, toDate: String, centre: String }], default: [] },

    vedicFaculty: { type: [{ facultyName: String, workshopName: String, association: String, fromDate: String, toDate: String, centre: String }], default: [] },

    placements: { type: [{ company: String, studentsPlaced: Number, package: String }], default: [] },

    mous: { type: [{ organization: String, signingDate: String, validity: String, purpose: String }], default: [] },

    skillDevelopment: { type: [{ programName: String, coordinator: String, topic: String, studentCount: Number, sessions: Number }], default: [] },
  },

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Report', ReportSchema);