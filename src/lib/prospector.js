export function validateProspectorInput(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Invalid research request.')
  const { industry, location, limit } = input
  if (typeof industry !== 'string' || typeof location !== 'string') throw new Error('Industry and location must be text.')
  const cleanIndustry = industry.trim()
  const cleanLocation = location.trim()
  if ([...cleanIndustry].length < 1 || [...cleanIndustry].length > 120) throw new Error('Enter an industry of 1–120 characters.')
  if ([...cleanLocation].length < 1 || [...cleanLocation].length > 120) throw new Error('Enter a location of 1–120 characters.')
  if (!Number.isInteger(limit) || limit < 1 || limit > 50) throw new Error('Lead limit must be a whole number from 1 to 50.')
  return { industry: cleanIndustry, location: cleanLocation, limit }
}
