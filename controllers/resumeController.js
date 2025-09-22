const pdfParse = require('../services/resumeServices.js')

const resumeController = async (req, res) => {
    const {skills} = req.body;
    const resumePath = req.file.path;

    const resultData = await pdfParse(resumePath,skills)
    res.status(200).json({
        message: 'File stored successfully',
        skills,
        resumePath,
        msg:{...resultData}
    })
}

module.exports = resumeController