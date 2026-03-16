import { Router, type IRouter } from "express";
import { db, resumesTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateResumeBody,
  UpdateResumeBody,
  GetResumeParams,
  UpdateResumeParams,
  DeleteResumeParams,
  AnalyzeAtsScoreParams,
  AnalyzeAtsScoreBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

router.get("/resumes", async (_req, res) => {
  try {
    const resumes = await db
      .select({
        id: resumesTable.id,
        title: resumesTable.title,
        template: resumesTable.template,
        createdAt: resumesTable.createdAt,
        updatedAt: resumesTable.updatedAt,
      })
      .from(resumesTable)
      .orderBy(resumesTable.updatedAt);

    const result = resumes.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));

    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "internal_error", message: "Failed to list resumes" });
  }
});

router.post("/resumes", async (req, res) => {
  try {
    const body = CreateResumeBody.parse(req.body);

    const [resume] = await db
      .insert(resumesTable)
      .values({
        title: body.title,
        template: body.template,
        data: body.data as Record<string, unknown>,
      })
      .returning();

    res.status(201).json({
      ...resume,
      createdAt: resume.createdAt.toISOString(),
      updatedAt: resume.updatedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "validation_error", message: String(err) });
  }
});

router.get("/resumes/:id", async (req, res) => {
  try {
    const { id } = GetResumeParams.parse({ id: Number(req.params.id) });

    const [resume] = await db
      .select()
      .from(resumesTable)
      .where(eq(resumesTable.id, id));

    if (!resume) {
      res.status(404).json({ error: "not_found", message: "Resume not found" });
      return;
    }

    res.json({
      ...resume,
      createdAt: resume.createdAt.toISOString(),
      updatedAt: resume.updatedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "validation_error", message: String(err) });
  }
});

router.put("/resumes/:id", async (req, res) => {
  try {
    const { id } = UpdateResumeParams.parse({ id: Number(req.params.id) });
    const body = UpdateResumeBody.parse(req.body);

    const existing = await db
      .select()
      .from(resumesTable)
      .where(eq(resumesTable.id, id));

    if (!existing.length) {
      res.status(404).json({ error: "not_found", message: "Resume not found" });
      return;
    }

    const updateValues: Record<string, unknown> = {
      updatedAt: new Date(),
    };
    if (body.title !== undefined) updateValues.title = body.title;
    if (body.template !== undefined) updateValues.template = body.template;
    if (body.data !== undefined) updateValues.data = body.data;

    const [updated] = await db
      .update(resumesTable)
      .set(updateValues)
      .where(eq(resumesTable.id, id))
      .returning();

    res.json({
      ...updated,
      createdAt: updated.createdAt.toISOString(),
      updatedAt: updated.updatedAt.toISOString(),
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "validation_error", message: String(err) });
  }
});

router.delete("/resumes/:id", async (req, res) => {
  try {
    const { id } = DeleteResumeParams.parse({ id: Number(req.params.id) });

    const [deleted] = await db
      .delete(resumesTable)
      .where(eq(resumesTable.id, id))
      .returning();

    if (!deleted) {
      res.status(404).json({ error: "not_found", message: "Resume not found" });
      return;
    }

    res.status(204).send();
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "validation_error", message: String(err) });
  }
});

router.post("/resumes/:id/ats-score", async (req, res) => {
  try {
    const { id } = AnalyzeAtsScoreParams.parse({ id: Number(req.params.id) });
    const { jobDescription } = AnalyzeAtsScoreBody.parse(req.body);

    const [resume] = await db
      .select()
      .from(resumesTable)
      .where(eq(resumesTable.id, id));

    if (!resume) {
      res.status(404).json({ error: "not_found", message: "Resume not found" });
      return;
    }

    const resumeText = extractResumeText(resume.data);
    const analysis = analyzeAts(resumeText, jobDescription);

    res.json(analysis);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "validation_error", message: String(err) });
  }
});

function extractResumeText(data: Record<string, unknown>): string {
  const parts: string[] = [];

  const personal = data.personalInfo as Record<string, string> | undefined;
  if (personal) {
    if (personal.jobTitle) parts.push(personal.jobTitle);
    if (personal.summary) parts.push(personal.summary);
  }

  const workExp = data.workExperience as Array<Record<string, unknown>> | undefined;
  if (workExp) {
    for (const job of workExp) {
      if (job.position) parts.push(String(job.position));
      if (job.company) parts.push(String(job.company));
      if (job.description) parts.push(String(job.description));
      const highlights = job.highlights as string[] | undefined;
      if (highlights) parts.push(...highlights);
    }
  }

  const skills = data.skills as Array<Record<string, unknown>> | undefined;
  if (skills) {
    for (const skill of skills) {
      if (skill.name) parts.push(String(skill.name));
      if (skill.category) parts.push(String(skill.category));
    }
  }

  const projects = data.projects as Array<Record<string, unknown>> | undefined;
  if (projects) {
    for (const project of projects) {
      if (project.name) parts.push(String(project.name));
      if (project.description) parts.push(String(project.description));
      const techs = project.technologies as string[] | undefined;
      if (techs) parts.push(...techs);
    }
  }

  const certs = data.certifications as Array<Record<string, unknown>> | undefined;
  if (certs) {
    for (const cert of certs) {
      if (cert.name) parts.push(String(cert.name));
      if (cert.issuer) parts.push(String(cert.issuer));
    }
  }

  return parts.join(" ").toLowerCase();
}

function analyzeAts(
  resumeText: string,
  jobDescription: string
): {
  score: number;
  keywords: Array<{ keyword: string; found: boolean; importance: "high" | "medium" | "low" }>;
  suggestions: string[];
  matchedKeywords: string[];
  missingKeywords: string[];
} {
  const jdLower = jobDescription.toLowerCase();

  const stopWords = new Set([
    "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
    "of", "with", "by", "from", "up", "about", "into", "through", "during",
    "is", "are", "was", "were", "be", "been", "being", "have", "has", "had",
    "do", "does", "did", "will", "would", "could", "should", "may", "might",
    "must", "shall", "can", "need", "dare", "ought", "used", "that", "this",
    "these", "those", "it", "its", "we", "you", "he", "she", "they", "who",
    "which", "when", "where", "why", "how", "all", "each", "every", "both",
    "few", "more", "most", "other", "some", "such", "no", "not", "only",
    "own", "same", "so", "than", "too", "very", "just", "as", "our", "your",
  ]);

  const wordFreq = new Map<string, number>();
  const words = jdLower
    .replace(/[^a-z0-9+#.\-/\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.has(w));

  for (const word of words) {
    wordFreq.set(word, (wordFreq.get(word) || 0) + 1);
  }

  const bigrams: string[] = [];
  const jdWords = words;
  for (let i = 0; i < jdWords.length - 1; i++) {
    bigrams.push(`${jdWords[i]} ${jdWords[i + 1]}`);
  }

  const bigramFreq = new Map<string, number>();
  for (const bg of bigrams) {
    bigramFreq.set(bg, (bigramFreq.get(bg) || 0) + 1);
  }

  const sortedWords = [...wordFreq.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([word]) => word);

  const sortedBigrams = [...bigramFreq.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([bg]) => bg);

  const allKeywords = [...new Set([...sortedBigrams, ...sortedWords])].slice(0, 20);

  const matched: string[] = [];
  const missing: string[] = [];

  const keywordResults = allKeywords.map((keyword, idx) => {
    const found = resumeText.includes(keyword);
    const importance: "high" | "medium" | "low" =
      idx < 5 ? "high" : idx < 12 ? "medium" : "low";

    if (found) {
      matched.push(keyword);
    } else {
      missing.push(keyword);
    }

    return { keyword, found, importance };
  });

  const highMatched = keywordResults.filter((k) => k.importance === "high" && k.found).length;
  const highTotal = keywordResults.filter((k) => k.importance === "high").length;
  const medMatched = keywordResults.filter((k) => k.importance === "medium" && k.found).length;
  const medTotal = keywordResults.filter((k) => k.importance === "medium").length;

  let score = 0;
  if (highTotal > 0) score += (highMatched / highTotal) * 60;
  if (medTotal > 0) score += (medMatched / medTotal) * 30;
  score += (matched.length / Math.max(allKeywords.length, 1)) * 10;
  score = Math.round(Math.min(score, 100));

  const suggestions: string[] = [];
  const missedHigh = keywordResults.filter((k) => k.importance === "high" && !k.found);
  if (missedHigh.length > 0) {
    suggestions.push(
      `Add these high-priority keywords: ${missedHigh.map((k) => k.keyword).join(", ")}`
    );
  }
  if (score < 40) {
    suggestions.push("Your resume needs significant improvement to match this job description.");
    suggestions.push("Try adding more specific skills and technologies mentioned in the job posting.");
  } else if (score < 70) {
    suggestions.push("Add more industry-specific terms from the job description.");
    suggestions.push("Quantify achievements with numbers and metrics.");
  } else {
    suggestions.push("Great match! Consider tailoring your summary section further.");
  }
  suggestions.push("Use active verbs (led, built, developed, implemented, managed) in experience bullets.");

  return {
    score,
    keywords: keywordResults,
    suggestions,
    matchedKeywords: matched,
    missingKeywords: missing,
  };
}

export default router;
