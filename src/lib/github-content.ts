
import 'server-only';

const REPOSITORY = 'uravi528/uravi-portfolio';
const BRANCH = 'main';

const allowedFiles = new Set([
  'src/data/published-projects.json',
  'src/data/published-notes.json',
]);

function validatePath(path: string) {
  if (!allowedFiles.has(path)) {
    throw new Error('Content path not permitted');
  }
}

async function githubRequest(
  path: string,
  options: RequestInit = {}
) {
  const token = process.env.GITHUB_CONTENT_TOKEN;

  if (!token) {
    throw new Error('Publishing is not configured');
  }

  return fetch(
    `https://api.github.com/repos/${REPOSITORY}/${path}`,
    {
      ...options,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'Content-Type': 'application/json',
      },
      cache: 'no-store',
    }
  );
}

export async function readContent(path: string) {
  validatePath(path);

  const response = await githubRequest(
    `contents/${path}?ref=${BRANCH}`
  );

  if (response.status === 404) {
    return { data: [], sha: null };
  }

  if (!response.ok) {
    throw new Error('Unable to read repository');
  }

  const file = await response.json();

  if (
    file.type !== 'file' ||
    file.encoding !== 'base64' ||
    typeof file.content !== 'string'
  ) {
    throw new Error('Unsupported repository content');
  }

  const decoded = Buffer.from(
    file.content,
    'base64'
  ).toString('utf8');

  return {
    data: JSON.parse(decoded),
    sha: file.sha as string,
  };
}

export async function publishContent(
  path: string,
  data: unknown,
  expectedSha: string | null
) {
  validatePath(path);

  const serialized = JSON.stringify(data, null, 2) + '\n';

  if (Buffer.byteLength(serialized) > 500_000) {
    throw new Error('Content exceeds size limit');
  }

  const current = await readContent(path);

  if (current.sha !== expectedSha) {
    return { conflict: true as const };
  }

  const response = await githubRequest(
    `contents/${path}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        message: `Studio: publish ${path.split('/').pop()}`,
        content: Buffer.from(serialized).toString('base64'),
        branch: BRANCH,
        ...(expectedSha ? { sha: expectedSha } : {}),
      }),
    }
  );

  if (response.status === 409) {
    return { conflict: true as const };
  }

  if (!response.ok) {
    throw new Error('Repository publishing failed');
  }

  const result = await response.json();

  return {
    conflict: false as const,
    commit: result.commit.sha as string,
    url: result.commit.html_url as string,
    sha: result.content.sha as string,
  };
}
