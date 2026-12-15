const mongoose = require('mongoose');


const sectionSchema = new mongoose.Schema({
    sectionName: {
        type: String,
        required: true
    },
    subSections: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubSection"
    }]
})




const Section = mongoose.model('Section', sectionSchema);
module.exports = Section;