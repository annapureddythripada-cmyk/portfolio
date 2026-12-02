import { ProfileData, PROJECTS, SKILLS } from '../data/portfolioData';

function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/[\u2022\u00b7]/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function generateResumePdfBlob(profile: ProfileData): Blob {
  const commands: string[] = [];
  let y = 746;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number] = [0.1, 0.13, 0.2]
  ) => {
    const safe = sanitizePdfText(text);
    commands.push(
      `BT /${font} ${size} Tf ${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} rg 1 0 0 1 ${x} ${yPos} Tm (${safe}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number] = [0.82, 0.85, 0.91]) => {
    commands.push(
      `${rgb[0].toFixed(3)} ${rgb[1].toFixed(3)} ${rgb[2].toFixed(3)} RG 0.75 w 48 ${yPos} m 564 ${yPos} l S`
    );
  };

  // Top Header Band
  commands.push('0.043 0.067 0.141 rg 0 676 612 116 re f');
  drawText(profile.name.toUpperCase(), 48, 744, 'F2', 20, [0.97, 0.98, 1.0]);
  drawText(
    `${profile.role} | BTech AIML Student (${profile.semester})`,
    48,
    722,
    'F1',
    11,
    [0.58, 0.75, 0.99]
  );

  const contactLine = wrapText(
    `Email: ${profile.email} | LinkedIn: ${profile.linkedinPlaceholder} | GitHub: ${profile.githubPlaceholder}`,
    95
  );
  contactLine.slice(0, 2).forEach((line, idx) => {
    drawText(line, 48, 701 - idx * 12, 'F1', 9, [0.82, 0.86, 0.94]);
  });

  y = 648;

  // Section: Summary
  drawText('PROFILE SUMMARY', 48, y, 'F2', 11, [0.15, 0.39, 0.92]);
  y -= 6;
  drawRule(y);
  y -= 16;

  const summaryLines = wrapText(
    `Aspiring AI/ML Engineer currently pursuing ${profile.degree} at ${profile.university} (${profile.semester}). Passionate about building computer vision applications, software engineering solutions, and balancing analytical technology work with dancing.`,
    92
  );
  for (const line of summaryLines) {
    drawText(line, 48, y, 'F1', 10, [0.15, 0.19, 0.27]);
    y -= 14;
  }

  y -= 10;

  // Section: Education
  drawText('EDUCATION', 48, y, 'F2', 11, [0.15, 0.39, 0.92]);
  y -= 6;
  drawRule(y);
  y -= 16;

  drawText(profile.university, 48, y, 'F2', 10.5, [0.08, 0.11, 0.18]);
  drawText(`Current: ${profile.semester}`, 456, y, 'F1', 9.5, [0.35, 0.4, 0.5]);
  y -= 14;
  drawText(profile.degree, 48, y, 'F1', 10, [0.2, 0.25, 0.33]);
  y -= 14;
  drawText(
    `CGPA: ${profile.cgpaPlaceholder} | Expected Graduation: ${profile.graduationPlaceholder}`,
    48,
    y,
    'F1',
    9.5,
    [0.38, 0.43, 0.52]
  );

  y -= 22;

  // Section: Technical Skills
  drawText('TECHNICAL SKILLS', 48, y, 'F2', 11, [0.15, 0.39, 0.92]);
  y -= 6;
  drawRule(y);
  y -= 16;

  const skillGroups: Array<{ label: string; items: string[] }> = [
    {
      label: 'Languages & Core CS:',
      items: SKILLS.filter((s) => s.category === 'Languages & CS').map((s) => s.name),
    },
    {
      label: 'Web & Frontend:',
      items: SKILLS.filter((s) => s.category === 'Web & Frontend').map((s) => s.name),
    },
    {
      label: 'Databases & Tooling:',
      items: SKILLS.filter((s) => s.category === 'Databases & Tools').map((s) => s.name),
    },
  ];

  for (const group of skillGroups) {
    drawText(group.label, 48, y, 'F2', 10, [0.1, 0.14, 0.22]);
    drawText(group.items.join(', '), 175, y, 'F1', 10, [0.2, 0.25, 0.33]);
    y -= 15;
  }

  y -= 12;

  // Section: Projects
  drawText('PROJECTS', 48, y, 'F2', 11, [0.15, 0.39, 0.92]);
  y -= 6;
  drawRule(y);
  y -= 16;

  for (const project of PROJECTS) {
    drawText(`${project.title} - ${project.subtitle}`, 48, y, 'F2', 10.5, [0.08, 0.11, 0.18]);
    drawText(project.category, 485, y, 'F1', 9, [0.35, 0.4, 0.5]);
    y -= 14;
    const descLines = wrapText(project.summary, 90);
    for (const line of descLines) {
      drawText(line, 48, y, 'F1', 9.5, [0.2, 0.25, 0.33]);
      y -= 13;
    }
    drawText(`Technologies: ${project.stack.join(' | ')}`, 48, y, 'F1', 9, [0.35, 0.42, 0.55]);
    y -= 17;
  }

  y -= 4;

  // Section: Interests & Additional Info
  drawText('INTERESTS & ADDITIONAL INFORMATION', 48, y, 'F2', 11, [0.15, 0.39, 0.92]);
  y -= 6;
  drawRule(y);
  y -= 16;

  drawText(
    'Interests: Artificial Intelligence, Machine Learning, Technology, and Dancing',
    48,
    y,
    'F1',
    10,
    [0.15, 0.19, 0.27]
  );
  y -= 14;
  drawText(
    `Location: ${profile.locationPlaceholder} | Phone: ${profile.phonePlaceholder}`,
    48,
    y,
    'F1',
    9.5,
    [0.38, 0.43, 0.52]
  );

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamByteLength = encoder.encode(streamContent).length;

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamByteLength} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([encoder.encode(pdf)], { type: 'application/pdf' });
}

export function triggerResumePdfDownload(profile: ProfileData): string {
  const blob = generateResumePdfBlob(profile);
  const url = URL.createObjectURL(blob);
  const safeFileName = `${profile.name.trim().replace(/\s+/g, '_') || 'Portfolio'}_Resume.pdf`;
  const link = document.createElement('a');
  link.href = url;
  link.download = safeFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
  return safeFileName;
}
