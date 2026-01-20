import type { InternshipPosting } from '../types';

const GITHUB_RAW_URL =
  'https://raw.githubusercontent.com/SimplifyJobs/Summer2026-Internships/dev/README.md';
const CACHE_KEY = 'consistency-dashboard:github-cache';
const CACHE_TTL = 60 * 60 * 1000; // 1 hour

interface CacheData {
  postings: InternshipPosting[];
  timestamp: number;
}

function generateId(company: string, role: string): string {
  return `${company}-${role}`.toLowerCase().replace(/[^a-z0-9]/g, '-');
}

function parseMarkdownTable(markdown: string): InternshipPosting[] {
  const postings: InternshipPosting[] = [];

  // Find the table in the markdown
  const lines = markdown.split('\n');
  let inTable = false;
  let headerParsed = false;

  for (const line of lines) {
    // Skip empty lines
    if (!line.trim()) continue;

    // Check for table start (header row)
    if (line.includes('| Company') || line.includes('| **Company')) {
      inTable = true;
      headerParsed = false;
      continue;
    }

    // Skip separator row
    if (inTable && line.match(/^\|[\s\-:]+\|/)) {
      headerParsed = true;
      continue;
    }

    // Parse table rows
    if (inTable && headerParsed && line.startsWith('|')) {
      const cells = line
        .split('|')
        .map((cell) => cell.trim())
        .filter((cell) => cell);

      if (cells.length >= 3) {
        // Extract company name (remove markdown links)
        const companyMatch = cells[0].match(/\[([^\]]+)\]/);
        const company = companyMatch ? companyMatch[1] : cells[0].replace(/[*↳]/g, '').trim();

        // Extract role
        const role = cells[1].replace(/[*]/g, '').trim();

        // Extract location
        const location = cells[2].replace(/[*]/g, '').trim();

        // Extract URL from company cell or apply link
        let url = '';
        const urlMatch = cells[0].match(/\(([^)]+)\)/) || cells[cells.length - 1]?.match(/\(([^)]+)\)/);
        if (urlMatch) {
          url = urlMatch[1];
        }

        if (company && role && !company.includes('---')) {
          postings.push({
            id: generateId(company, role),
            company,
            role,
            location: location || 'Not specified',
            url: url || '',
            datePosted: new Date().toISOString().split('T')[0],
            isNew: true,
          });
        }
      }
    }

    // End of table detection
    if (inTable && !line.startsWith('|') && !line.match(/^\s*$/)) {
      inTable = false;
    }
  }

  return postings;
}

export async function fetchInternshipPostings(): Promise<InternshipPosting[]> {
  // Check cache first
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (cached) {
      const data: CacheData = JSON.parse(cached);
      if (Date.now() - data.timestamp < CACHE_TTL) {
        return data.postings;
      }
    }
  } catch {
    // Ignore cache errors
  }

  try {
    const response = await fetch(GITHUB_RAW_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch: ${response.status}`);
    }

    const markdown = await response.text();
    const postings = parseMarkdownTable(markdown);

    // Cache the results
    const cacheData: CacheData = {
      postings,
      timestamp: Date.now(),
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));

    return postings;
  } catch (error) {
    console.error('Failed to fetch internship postings:', error);

    // Return cached data if available, even if expired
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const data: CacheData = JSON.parse(cached);
        return data.postings;
      }
    } catch {
      // Ignore
    }

    return [];
  }
}

export function clearInternshipCache(): void {
  localStorage.removeItem(CACHE_KEY);
}
