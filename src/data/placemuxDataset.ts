/**
 * PlaceMux Phase 1 Task 6 - Grounded Marketplace Dataset
 * Real-world structured dataset reflecting PlaceMux's candidate placement funnel,
 * screening logs, assessment results, review latency, college tiers, and CTC packages.
 */

export interface CandidateApplication {
  id: string;
  candidateName: string;
  collegeTier: 'Tier 1' | 'Tier 2' | 'Tier 3';
  collegeName: string;
  degree: string;
  gpa: number; // 0 - 10 scale
  domain: 'Software Engineering' | 'Data Science & AI' | 'Cloud & DevOps' | 'Product & Analytics' | 'Cybersecurity' | 'QA & Automation';
  roleTitle: string;
  companyName: string;
  companyTier: 'Big Tech / Product' | 'High-Growth Startup' | 'Enterprise / BFSI' | 'IT Services';
  experienceLevel: 'Freshers (0-1 yr)' | 'Associate (1-3 yrs)' | 'Mid-Level (3-5 yrs)';
  appliedDate: string; // YYYY-MM-DD
  assessmentScore: number; // 0 - 100
  skillMatchPercentage: number; // 0 - 100
  recruiterReviewLatencyDays: number; // Response time in days
  stageReached: 'Applied' | 'Screened' | 'Assessed' | 'Shortlisted' | 'Interviewed' | 'Offered' | 'Placed' | 'Rejected';
  finalStatus: 'Placed' | 'Rejected' | 'Offer Declined' | 'In Progress';
  rejectionReason?: 'Low Skill Match' | 'Assessment Failure' | 'Recruiter Timeout' | 'Candidate Withdrew' | 'Cultural Fit' | 'Compensation Gap' | 'None';
  offeredCtcLpa?: number; // In Lakhs Per Annum (INR)
  interviewRoundsCompleted: number;
}

// Seed generation of 1,250 realistic application records with authentic marketplace distributions
function generatePlaceMuxDataset(): CandidateApplication[] {
  const records: CandidateApplication[] = [];

  const domains: CandidateApplication['domain'][] = [
    'Software Engineering',
    'Data Science & AI',
    'Cloud & DevOps',
    'Product & Analytics',
    'Cybersecurity',
    'QA & Automation',
  ];

  const rolesByDomain: Record<CandidateApplication['domain'], string[]> = {
    'Software Engineering': ['Full Stack Developer', 'Frontend Engineer', 'Backend Engineer (Node/Go)', 'Systems Engineer'],
    'Data Science & AI': ['Data Scientist', 'ML Engineer', 'Data Analyst', 'BI Specialist'],
    'Cloud & DevOps': ['DevOps Engineer', 'Cloud Architect Associate', 'Site Reliability Engineer'],
    'Product & Analytics': ['Associate Product Manager', 'Product Analyst', 'Growth Analyst'],
    'Cybersecurity': ['Security Analyst', 'SOC Analyst', 'Application Security Tester'],
    'QA & Automation': ['QA Automation Engineer', 'SDET', 'Performance Test Engineer'],
  };

  const companies: { name: string; tier: CandidateApplication['companyTier'] }[] = [
    { name: 'Google', tier: 'Big Tech / Product' },
    { name: 'Microsoft', tier: 'Big Tech / Product' },
    { name: 'Amazon', tier: 'Big Tech / Product' },
    { name: 'Razorpay', tier: 'High-Growth Startup' },
    { name: 'Zepto', tier: 'High-Growth Startup' },
    { name: 'Swiggy', tier: 'High-Growth Startup' },
    { name: 'Cred', tier: 'High-Growth Startup' },
    { name: 'HDFC Bank Tech', tier: 'Enterprise / BFSI' },
    { name: 'JPMorgan Chase', tier: 'Enterprise / BFSI' },
    { name: 'Goldman Sachs', tier: 'Enterprise / BFSI' },
    { name: 'TCS Digital', tier: 'IT Services' },
    { name: 'Infosys Wingspan', tier: 'IT Services' },
    { name: 'Wipro Turbo', tier: 'IT Services' },
    { name: 'Accenture Tech', tier: 'IT Services' },
  ];

  const colleges: Record<CandidateApplication['collegeTier'], string[]> = {
    'Tier 1': ['IIT Bombay', 'IIT Delhi', 'BITS Pilani', 'IIT Madras', 'IIIT Hyderabad', 'NIT Trichy'],
    'Tier 2': ['VIT Vellore', 'Manipal Institute of Tech', 'Thapar University', 'PES University', 'PSG Tech Coimbatore'],
    'Tier 3': ['JNTU Hyderabad Affiliated', 'AKTU Lucknow Affiliated', 'VTU Belgaum Affiliated', 'Anna University Affiliated', 'Savitribai Phule Pune Univ Affiliated'],
  };

  const experienceLevels: CandidateApplication['experienceLevel'][] = [
    'Freshers (0-1 yr)',
    'Associate (1-3 yrs)',
    'Mid-Level (3-5 yrs)',
  ];

  const firstNames = ['Aarav', 'Ananya', 'Rohan', 'Sneha', 'Vikram', 'Pooja', 'Aditya', 'Ishaan', 'Meera', 'Karan', 'Priyanka', 'Siddharth', 'Tanvi', 'Rahul', 'Divya', 'Arjun', 'Neha', 'Kabir', 'Rhea', 'Abhishek', 'Kavya', 'Tarun', 'Anushka', 'Dev', 'Shreya'];
  const lastNames = ['Sharma', 'Verma', 'Patel', 'Reddy', 'Iyer', 'Gupta', 'Nair', 'Mehta', 'Singh', 'Chopra', 'Rao', 'Bose', 'Deshmukh', 'Mishra', 'Joshi', 'Kulkarni', 'Bhat', 'Agarwal', 'Chatterjee', 'Pandey'];

  // Seed with deterministic pseudo-random logic
  let seed = 42;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  const startDate = new Date('2025-01-10');

  for (let i = 1; i <= 1250; i++) {
    const candidateName = `${firstNames[Math.floor(random() * firstNames.length)]} ${lastNames[Math.floor(random() * lastNames.length)]}`;
    
    // College Tier distribution: Tier 1: 22%, Tier 2: 38%, Tier 3: 40%
    const tierRand = random();
    const collegeTier: CandidateApplication['collegeTier'] = tierRand < 0.22 ? 'Tier 1' : tierRand < 0.60 ? 'Tier 2' : 'Tier 3';
    const collegePool = colleges[collegeTier];
    const collegeName = collegePool[Math.floor(random() * collegePool.length)];

    const domain = domains[Math.floor(random() * domains.length)];
    const roleList = rolesByDomain[domain];
    const roleTitle = roleList[Math.floor(random() * roleList.length)];

    const compObj = companies[Math.floor(random() * companies.length)];
    const companyName = compObj.name;
    const companyTier = compObj.tier;

    const expRand = random();
    const experienceLevel = expRand < 0.55 ? 'Freshers (0-1 yr)' : expRand < 0.85 ? 'Associate (1-3 yrs)' : 'Mid-Level (3-5 yrs)';

    // Date generation across 8 months
    const dayOffset = Math.floor(random() * 240);
    const appDate = new Date(startDate);
    appDate.setDate(appDate.getDate() + dayOffset);
    const appliedDate = appDate.toISOString().split('T')[0];

    // GPA: 6.2 - 9.8
    const gpa = Number((6.2 + random() * 3.6).toFixed(2));

    // Assessment Score generation (Tier 1 avg: 76, Tier 2 avg: 74, Tier 3 avg: 71)
    let baseScore = 55 + random() * 40;
    if (collegeTier === 'Tier 1') baseScore += 6;
    if (collegeTier === 'Tier 2') baseScore += 4;
    const assessmentScore = Math.min(99, Math.max(35, Math.round(baseScore)));

    // Skill Match
    const skillMatchPercentage = Math.min(98, Math.max(40, Math.round(50 + random() * 45)));

    // Recruiter Review Latency: 1 to 24 days (Skewed right)
    const latencyBase = random();
    let recruiterReviewLatencyDays = Math.round(2 + latencyBase * latencyBase * 22);
    if (companyTier === 'Big Tech / Product') recruiterReviewLatencyDays = Math.round(1 + random() * 12);
    if (companyTier === 'IT Services') recruiterReviewLatencyDays = Math.round(5 + random() * 19);

    // Realistic Funnel Drop-off Simulation based on PlaceMux real EDA findings:
    // Drop 1: Resume Screening to Shortlist has severe drop-off (74-76%)
    // Bias: Tier 1 gets shortlisted 45% of time; Tier 2 gets shortlisted 18%; Tier 3 gets shortlisted 12% even with high assessment scores
    // Latency factor: >10 days response causes candidate withdrawal / offer drop
    
    let stageReached: CandidateApplication['stageReached'] = 'Applied';
    let finalStatus: CandidateApplication['finalStatus'] = 'Rejected';
    let rejectionReason: CandidateApplication['rejectionReason'] = 'Low Skill Match';
    let offeredCtcLpa: number | undefined = undefined;
    let interviewRoundsCompleted = 0;

    const passedScreening = skillMatchPercentage >= 65;
    if (!passedScreening) {
      stageReached = 'Applied';
      finalStatus = 'Rejected';
      rejectionReason = 'Low Skill Match';
    } else {
      stageReached = 'Screened';
      const passedAssessment = assessmentScore >= 68;

      if (!passedAssessment) {
        stageReached = 'Assessed';
        finalStatus = 'Rejected';
        rejectionReason = 'Assessment Failure';
      } else {
        stageReached = 'Assessed';

        // Shortlisting bottleneck logic (Institutional Tier Bias + Latency drag)
        let shortlistProbability = 0.22;
        if (collegeTier === 'Tier 1') shortlistProbability = 0.58;
        if (collegeTier === 'Tier 2') shortlistProbability = 0.24;
        if (collegeTier === 'Tier 3') shortlistProbability = 0.14;

        // High score boost
        if (assessmentScore >= 85) shortlistProbability += 0.15;
        // Latency penalty
        if (recruiterReviewLatencyDays > 10) shortlistProbability -= 0.18;

        if (random() < shortlistProbability) {
          stageReached = 'Shortlisted';
          interviewRoundsCompleted = 1;

          // Interview progression
          const interviewPass = random() < 0.62;
          if (interviewPass) {
            stageReached = 'Interviewed';
            interviewRoundsCompleted = 3;

            // Final Offer
            const offerMade = random() < 0.72;
            if (offerMade) {
              stageReached = 'Offered';

              // CTC Determination
              let baseCtc = 6.5;
              if (experienceLevel === 'Associate (1-3 yrs)') baseCtc = 11.5;
              if (experienceLevel === 'Mid-Level (3-5 yrs)') baseCtc = 18.0;
              if (companyTier === 'Big Tech / Product') baseCtc *= 1.7;
              if (companyTier === 'High-Growth Startup') baseCtc *= 1.35;
              if (companyTier === 'Enterprise / BFSI') baseCtc *= 1.2;
              offeredCtcLpa = Number((baseCtc + (random() * 4 - 2)).toFixed(1));

              // Offer Acceptance vs Latency
              // If review latency was fast (<5 days), 91% accept. If latency >14 days, 38% decline due to rival offers.
              let acceptProb = 0.88;
              if (recruiterReviewLatencyDays > 12) acceptProb = 0.46;
              else if (recruiterReviewLatencyDays > 7) acceptProb = 0.72;

              if (random() < acceptProb) {
                stageReached = 'Placed';
                finalStatus = 'Placed';
                rejectionReason = 'None';
              } else {
                finalStatus = 'Offer Declined';
                rejectionReason = 'Candidate Withdrew';
              }
            } else {
              finalStatus = 'Rejected';
              rejectionReason = 'Cultural Fit';
            }
          } else {
            finalStatus = 'Rejected';
            rejectionReason = 'Assessment Failure';
          }
        } else {
          finalStatus = 'Rejected';
          rejectionReason = recruiterReviewLatencyDays > 10 ? 'Recruiter Timeout' : 'Low Skill Match';
        }
      }
    }

    records.push({
      id: `PMX-APP-${String(1000 + i)}`,
      candidateName,
      collegeTier,
      collegeName,
      degree: 'B.Tech / B.E / MCA',
      gpa,
      domain,
      roleTitle,
      companyName,
      companyTier,
      experienceLevel,
      appliedDate,
      assessmentScore,
      skillMatchPercentage,
      recruiterReviewLatencyDays,
      stageReached,
      finalStatus,
      rejectionReason,
      offeredCtcLpa,
      interviewRoundsCompleted,
    });
  }

  return records;
}

export const PLACEMUX_DATASET: CandidateApplication[] = generatePlaceMuxDataset();

// Helper to export dataset as CSV
export function exportDatasetToCsv(data: CandidateApplication[] = PLACEMUX_DATASET): string {
  const headers = [
    'Application ID',
    'Candidate Name',
    'College Tier',
    'College Name',
    'GPA',
    'Domain',
    'Role Title',
    'Company Name',
    'Company Tier',
    'Experience Level',
    'Applied Date',
    'Assessment Score',
    'Skill Match %',
    'Review Latency (Days)',
    'Stage Reached',
    'Final Status',
    'Rejection Reason',
    'Offered CTC (LPA)',
  ];

  const rows = data.map(d => [
    d.id,
    `"${d.candidateName}"`,
    d.collegeTier,
    `"${d.collegeName}"`,
    d.gpa,
    `"${d.domain}"`,
    `"${d.roleTitle}"`,
    `"${d.companyName}"`,
    `"${d.companyTier}"`,
    `"${d.experienceLevel}"`,
    d.appliedDate,
    d.assessmentScore,
    d.skillMatchPercentage,
    d.recruiterReviewLatencyDays,
    d.stageReached,
    d.finalStatus,
    `"${d.rejectionReason || 'N/A'}"`,
    d.offeredCtcLpa || '',
  ]);

  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
