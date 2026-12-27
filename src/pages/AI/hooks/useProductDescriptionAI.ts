import { useState } from "react";
import { toast } from "react-toastify";

type Tone = "professional" | "friendly" | "concise" | "playful";

function capitalize(s?: string) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function sanitizeWords(input: string) {
  return input
    .replace(/[^\w\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

const benefitVerbs: Record<string, string> = {
  durable: "built to last",
  lightweight: "ultra-light for comfort",
  premium: "premium-grade materials",
  wireless: "wireless convenience",
  water: "water-resistant design",
  washable: "easy to clean",
  eco: "eco-friendly materials",
  portable: "portable & travel-ready",
  fast: "high-performance speed",
  secure: "security-focused design",
};

function pickVerbForWord(word: string) {
  const key = word.toLowerCase();

  if (benefitVerbs[key]) return benefitVerbs[key];
  if (key.length <= 2) return "";

  return `${key} optimized`;
}

function generateShort(name: string, category: string, tone: Tone) {
  const t =
    tone === "professional"
      ? "Designed for"
      : tone === "friendly"
        ? "Perfect for"
        : tone === "concise"
          ? "Ideal for"
          : "Made for";

  const catPart = category ? `${category}` : "everyday use";

  return `${capitalize(name)} — ${t} ${catPart}.`;
}

function generateLong(
  name: string,
  category: string,
  hint: string,
  tone: Tone,
) {
  const parts: string[] = [];

  const base = `${capitalize(name)} is a ${
    category || "product"
  } crafted to deliver great value.`;

  parts.push(base);

  const words = sanitizeWords(`${name} ${hint}`).slice(0, 6);

  const benefits = words
    .map((w) => pickVerbForWord(w))
    .filter(Boolean)
    .slice(0, 3);

  if (benefits.length) {
    parts.push(
      `Key benefits include ${benefits.join(", ")} that enhance the experience.`,
    );
  } else {
    parts.push(
      "It combines thoughtful design and reliable performance to meet daily needs.",
    );
  }

  if (tone === "friendly") {
    parts.push(
      "Whether you're upgrading your setup or buying for the first time, it's easy to love.",
    );
  } else if (tone === "playful") {
    parts.push("A joyful pick that brings convenience and a smile.");
  } else if (tone === "concise") {
    parts.push("Efficient, reliable, and value-focused.");
  } else {
    parts.push("Engineered with attention to detail and long-term durability.");
  }

  return parts.join(" ");
}

function generateBullets(name: string, hint: string, category: string) {
  const words = sanitizeWords(`${name} ${hint} ${category}`).slice(0, 8);
  const bullets = new Set<string>();

  bullets.add("High quality construction for everyday use.");
  bullets.add("Thoughtful design that prioritizes user experience.");
  bullets.add("Easy to clean and maintain.");

  words.forEach((w) => {
    const verb = pickVerbForWord(w);

    if (verb) bullets.add(`${capitalize(w)} — ${verb}.`);
  });

  const arr = Array.from(bullets).slice(0, 5);

  while (arr.length < 5) {
    arr.push("Reliable and backed by support.");
  }

  return arr;
}

function generateKeywords(name: string, category: string, hint: string) {
  const candidates = sanitizeWords(`${name} ${category} ${hint}`)
    .map((w) => w.toLowerCase())
    .filter((w) => w.length > 2);

  const unique = Array.from(new Set(candidates));

  return unique.slice(0, 8);
}

function generateMeta(shortDesc: string, longDesc: string) {
  const base = `${shortDesc} ${longDesc}`;

  if (base.length <= 150) return base;

  return base.substring(0, 147).trim() + "...";
}

export default function useProductDescriptionAI() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [hint, setHint] = useState("");
  const [tone, setTone] = useState<Tone>("professional");

  const [shortDesc, setShortDesc] = useState("");
  const [longDesc, setLongDesc] = useState("");
  const [bullets, setBullets] = useState<string[]>([]);
  const [keywords, setKeywords] = useState<string[]>([]);
  const [meta, setMeta] = useState("");

  const [loading, setLoading] = useState(false);

  const handleGenerate = () => {
    if (!name.trim()) {
      toast.warn("Please provide a product name.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const s = generateShort(name, category, tone);
      const l = generateLong(name, category, hint, tone);
      const b = generateBullets(name, hint, category);
      const k = generateKeywords(name, category, hint);
      const m = generateMeta(s, l);

      setShortDesc(s);
      setLongDesc(l);
      setBullets(b);
      setKeywords(k);
      setMeta(m);
      setLoading(false);

      toast.success("Generated product content — tweak as needed.");
    }, 250);
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Unable to copy — please select and copy manually.");
    }
  };

  const handleCopyAll = async () => {
    const all = [
      `Short: ${shortDesc}`,
      `Long: ${longDesc}`,
      `Bullets:\n${bullets.map((b, i) => `${i + 1}. ${b}`).join("\n")}`,
      `Keywords: ${keywords.join(", ")}`,
      `Meta: ${meta}`,
    ].join("\n\n");

    await handleCopy(all);
  };

  return {
    name,
    setName,
    category,
    setCategory,
    hint,
    setHint,
    tone,
    setTone,
    shortDesc,
    longDesc,
    bullets,
    keywords,
    meta,
    loading,
    handleGenerate,
    handleCopy,
    handleCopyAll,
  };
}
