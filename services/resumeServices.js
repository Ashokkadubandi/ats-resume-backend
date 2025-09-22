const Pdf = require('pdf-parse')
const natural = require('natural')
const fs = require('fs')

const pdfParse = async (filePath,skills) => {
  // Read & Store a file as Buffer
  const resumeBuffer = fs.readFileSync(filePath)
  const resumeData = await Pdf(resumeBuffer)

  // Extracting Text using Natural from the file
  const tokeniezer = new natural.WordTokenizer()
  const resumeTokens = tokeniezer.tokenize(resumeData.text.toLocaleLowerCase())
  const jobTokens = tokeniezer.tokenize(skills.toLocaleLowerCase())
  
  // Remove Duplicates
  const resumeSkills = new Set(resumeTokens)
  const jobSkills = new Set(jobTokens)

  // Comparing missed & matched skills
  const matchedSkills = [...jobSkills].filter(skill => resumeSkills.has(skill))
  const missedSkills = [...jobSkills].filter(skill => !resumeSkills.has(skill))

  // console.log(resumeSkills)
  // console.log(missedSkills)
  // console.log(matchedSkills)

  // Percentage for matching
  const percentage = Math.round((matchedSkills.length / jobSkills.size) * 100)

  return {percentage,missedSkills,matchedSkills,shortList:percentage >= 70}
}

module.exports = pdfParse