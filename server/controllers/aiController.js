// Mock AI suggestions controller
// In production, this would integrate with OpenAI or another AI service

const SUGGESTION_TEMPLATES = {
  summary: [
    'Consider adding quantifiable achievements to make your summary more impactful.',
    'Use industry-specific keywords to improve ATS compatibility.',
    'Keep your summary to 2-3 sentences focusing on your unique value proposition.',
    'Mention years of experience and primary expertise areas.'
  ],
  experience: [
    'Use action verbs at the beginning of each bullet point (Led, Developed, Implemented).',
    'Include metrics where possible: percentages, dollar amounts, or scale of impact.',
    'Tailor your experience descriptions to match the job description keywords.',
    'Remove outdated or irrelevant positions from your work history.'
  ],
  skills: [
    'Group similar skills together for better readability.',
    'Include both technical and soft skills relevant to your target role.',
    'Add proficiency levels to give recruiters better context.',
    'Prioritize skills mentioned in the job posting.'
  ],
  education: [
    'Include relevant coursework that aligns with the job requirements.',
    'Add academic projects that demonstrate practical application of skills.',
    'Consider omitting graduation year if it reveals your age.',
    'List relevant certifications and training programs.'
  ],
  projects: [
    'Include links to live demos or repositories if available.',
    'Describe your specific role and contributions to the project.',
    'List technologies and tools used in each project.',
    'Choose projects that demonstrate relevant, current skills.'
  ]
};

export function getSuggestions(req, res) {
  try {
    const { section, content } = req.body;

    if (!section || !content) {
      return res.status(400).json({ error: 'Section and content are required' });
    }

    // Simulate AI processing delay
    const baseSuggestions = SUGGESTION_TEMPLATES[section] || SUGGESTION_TEMPLATES.summary;
    
    // Generate contextual suggestions based on content length and type
    const suggestions = [];
    
    // Content-specific suggestions
    if (content.length < 100) {
      suggestions.push('Your content seems brief. Consider adding more detail to strengthen your application.');
    }
    
    // Add general suggestions
    const randomSuggestions = baseSuggestions
      .sort(() => Math.random() - 0.5)
      .slice(0, 2);
    
    suggestions.push(...randomSuggestions);

    // Check for common issues
    if (section === 'experience' && !content.match(/(\d+%|increased|decreased|improved|reduced|saved|managed|led|developed)/gi)) {
      suggestions.push('Try adding quantifiable metrics to demonstrate your impact.');
    }

    if (content.includes('responsibilities included')) {
      suggestions.push('Replace generic responsibilities with specific achievements.');
    }

    res.json({ 
      suggestions: suggestions.slice(0, 3),
      section,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('AI suggestions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
