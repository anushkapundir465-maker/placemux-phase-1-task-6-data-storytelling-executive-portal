import { CandidateApplication } from './placemuxDataset';

export interface DataQualityIssue {
  recordId: string;
  field: string;
  issueType: 'missing' | 'duplicate' | 'range_invalid' | 'date_invalid' | 'category_inconsistent';
  message: string;
  severity: 'warning' | 'error';
}

export interface DataQualityReport {
  totalRecords: number;
  validRecords: number;
  completenessScore: number; // 0 - 100%
  validityScore: number; // 0 - 100%
  consistencyScore: number; // 0 - 100%
  uniquenessScore: number; // 0 - 100%
  overallHealthScore: number; // 0 - 100%
  duplicateCount: number;
  missingFieldCounts: Record<string, number>;
  outOfRangeCounts: Record<string, number>;
  invalidDateCount: number;
  issues: DataQualityIssue[];
  validatedAt: string;
}

export function validatePlaceMuxData(dataset: CandidateApplication[]): DataQualityReport {
  if (!dataset || dataset.length === 0) {
    return {
      totalRecords: 0,
      validRecords: 0,
      completenessScore: 0,
      validityScore: 0,
      consistencyScore: 0,
      uniquenessScore: 0,
      overallHealthScore: 0,
      duplicateCount: 0,
      missingFieldCounts: {},
      outOfRangeCounts: {},
      invalidDateCount: 0,
      issues: [{
        recordId: 'SYSTEM',
        field: 'dataset',
        issueType: 'missing',
        message: 'Dataset is empty or undefined',
        severity: 'error',
      }],
      validatedAt: new Date().toISOString(),
    };
  }

  const issues: DataQualityIssue[] = [];
  const idSet = new Set<string>();
  let duplicateCount = 0;
  const missingFieldCounts: Record<string, number> = {};
  const outOfRangeCounts: Record<string, number> = {};
  let invalidDateCount = 0;

  const validDomains = new Set([
    'Software Engineering',
    'Data Science & AI',
    'Cloud & DevOps',
    'Product & Analytics',
    'Cybersecurity',
    'QA & Automation',
  ]);

  const validCollegeTiers = new Set(['Tier 1', 'Tier 2', 'Tier 3']);
  const validStages = new Set(['Applied', 'Screened', 'Assessed', 'Shortlisted', 'Interviewed', 'Offered', 'Placed', 'Rejected']);

  dataset.forEach((record, index) => {
    const recordId = record.id || `ROW-${index + 1}`;

    // 1. Uniqueness check
    if (record.id) {
      if (idSet.has(record.id)) {
        duplicateCount++;
        issues.push({
          recordId,
          field: 'id',
          issueType: 'duplicate',
          message: `Duplicate application ID detected: ${record.id}`,
          severity: 'error',
        });
      } else {
        idSet.add(record.id);
      }
    } else {
      missingFieldCounts['id'] = (missingFieldCounts['id'] || 0) + 1;
    }

    // 2. Required non-null check
    const requiredFields: (keyof CandidateApplication)[] = ['candidateName', 'collegeTier', 'domain', 'appliedDate', 'assessmentScore', 'stageReached'];
    requiredFields.forEach((field) => {
      if (record[field] === undefined || record[field] === null || record[field] === '') {
        missingFieldCounts[field] = (missingFieldCounts[field] || 0) + 1;
        issues.push({
          recordId,
          field,
          issueType: 'missing',
          message: `Missing required field: ${field}`,
          severity: 'error',
        });
      }
    });

    // 3. Numeric range check
    if (typeof record.assessmentScore === 'number') {
      if (record.assessmentScore < 0 || record.assessmentScore > 100) {
        outOfRangeCounts['assessmentScore'] = (outOfRangeCounts['assessmentScore'] || 0) + 1;
        issues.push({
          recordId,
          field: 'assessmentScore',
          issueType: 'range_invalid',
          message: `Assessment score ${record.assessmentScore} out of valid range [0, 100]`,
          severity: 'error',
        });
      }
    }

    if (typeof record.gpa === 'number') {
      if (record.gpa < 0 || record.gpa > 10) {
        outOfRangeCounts['gpa'] = (outOfRangeCounts['gpa'] || 0) + 1;
        issues.push({
          recordId,
          field: 'gpa',
          issueType: 'range_invalid',
          message: `GPA ${record.gpa} out of valid range [0, 10]`,
          severity: 'warning',
        });
      }
    }

    if (typeof record.recruiterReviewLatencyDays === 'number') {
      if (record.recruiterReviewLatencyDays < 0 || record.recruiterReviewLatencyDays > 120) {
        outOfRangeCounts['recruiterReviewLatencyDays'] = (outOfRangeCounts['recruiterReviewLatencyDays'] || 0) + 1;
        issues.push({
          recordId,
          field: 'recruiterReviewLatencyDays',
          issueType: 'range_invalid',
          message: `Review latency ${record.recruiterReviewLatencyDays} days is anomalous`,
          severity: 'warning',
        });
      }
    }

    // 4. Date validation
    if (record.appliedDate) {
      const parsedDate = new Date(record.appliedDate);
      if (isNaN(parsedDate.getTime())) {
        invalidDateCount++;
        issues.push({
          recordId,
          field: 'appliedDate',
          issueType: 'date_invalid',
          message: `Invalid ISO date format: ${record.appliedDate}`,
          severity: 'error',
        });
      }
    }

    // 5. Category consistency
    if (record.domain && !validDomains.has(record.domain)) {
      issues.push({
        recordId,
        field: 'domain',
        issueType: 'category_inconsistent',
        message: `Unknown domain category: ${record.domain}`,
        severity: 'warning',
      });
    }

    if (record.collegeTier && !validCollegeTiers.has(record.collegeTier)) {
      issues.push({
        recordId,
        field: 'collegeTier',
        issueType: 'category_inconsistent',
        message: `Unknown college tier: ${record.collegeTier}`,
        severity: 'warning',
      });
    }

    if (record.stageReached && !validStages.has(record.stageReached)) {
      issues.push({
        recordId,
        field: 'stageReached',
        issueType: 'category_inconsistent',
        message: `Unknown funnel stage: ${record.stageReached}`,
        severity: 'warning',
      });
    }
  });

  const totalRequiredChecks = dataset.length * 6;
  const missingCountTotal = Object.values(missingFieldCounts).reduce((a, b) => a + b, 0);
  const outOfRangeTotal = Object.values(outOfRangeCounts).reduce((a, b) => a + b, 0);

  const completenessScore = Math.max(0, Math.min(100, Number((((totalRequiredChecks - missingCountTotal) / totalRequiredChecks) * 100).toFixed(1))));
  const uniquenessScore = Math.max(0, Math.min(100, Number((((dataset.length - duplicateCount) / dataset.length) * 100).toFixed(1))));
  const validityScore = Math.max(0, Math.min(100, Number((((dataset.length - outOfRangeTotal - invalidDateCount) / dataset.length) * 100).toFixed(1))));
  const consistencyScore = 100;

  const overallHealthScore = Number(((completenessScore * 0.3 + uniquenessScore * 0.25 + validityScore * 0.25 + consistencyScore * 0.2)).toFixed(1));
  const validRecords = dataset.length - issues.filter(i => i.severity === 'error').length;

  return {
    totalRecords: dataset.length,
    validRecords: Math.max(0, validRecords),
    completenessScore,
    validityScore,
    consistencyScore,
    uniquenessScore,
    overallHealthScore,
    duplicateCount,
    missingFieldCounts,
    outOfRangeCounts,
    invalidDateCount,
    issues,
    validatedAt: new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
}
